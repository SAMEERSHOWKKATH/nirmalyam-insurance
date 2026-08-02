"""Claim assistance integrations: storage, AI summary, WhatsApp notify."""
from __future__ import annotations

import logging
import os
import re
import uuid
from datetime import datetime
from typing import Iterable

from django.conf import settings
from django.utils import timezone

logger = logging.getLogger(__name__)

ALLOWED_EXTENSIONS = {".pdf", ".jpg", ".jpeg", ".png", ".doc", ".docx"}
MAX_FILE_BYTES = 20 * 1024 * 1024


def generate_claim_id() -> str:
    stamp = timezone.now().strftime("%y%m%d")
    return f"CA-{stamp}-{uuid.uuid4().hex[:6].upper()}"


def validate_upload(name: str, size: int) -> None:
    ext = os.path.splitext(name or "")[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise ValueError(f"Unsupported file type: {ext or 'unknown'}. Allowed: PDF, JPG, PNG, DOC, DOCX")
    if size > MAX_FILE_BYTES:
        raise ValueError("Each file must be 20 MB or smaller")


def upload_to_cloudinary(file_obj, folder: str = "nirmalyam/claims") -> str:
    """Upload file to Cloudinary when CLOUDINARY_URL is set; else return empty (local file used)."""
    cloud_url = getattr(settings, "CLOUDINARY_URL", "") or os.getenv("CLOUDINARY_URL", "")
    if not cloud_url:
        return ""
    try:
        import cloudinary
        import cloudinary.uploader

        cloudinary.config(cloudinary_url=cloud_url)
        result = cloudinary.uploader.upload(
            file_obj,
            folder=folder,
            resource_type="auto",
            use_filename=True,
            unique_filename=True,
        )
        return result.get("secure_url") or result.get("url") or ""
    except Exception as exc:  # noqa: BLE001
        logger.exception("Cloudinary upload failed: %s", exc)
        return ""


def build_template_summary(claim, documents: Iterable) -> str:
    docs = list(documents)
    doc_lines = "\n".join(
        f"- {d.get_doc_type_display()}: {d.original_name} ({d.cloud_url or 'local file'})"
        for d in docs
    ) or "- None"
    submitted = timezone.localtime(claim.created_at).strftime("%d %b %Y, %I:%M %p IST")
    return (
        f"CLAIM ASSISTANCE SUMMARY\n"
        f"Claim ID: {claim.claim_id}\n"
        f"Status: {claim.get_status_display()}\n"
        f"Submitted: {submitted}\n\n"
        f"CUSTOMER DETAILS\n"
        f"Name: {claim.full_name}\n"
        f"Mobile: {claim.mobile}\n"
        f"Email: {claim.email}\n"
        f"Address: {claim.address}\n\n"
        f"POLICY INFORMATION\n"
        f"Insurer: {claim.insurance_company}\n"
        f"Policy No: {claim.policy_number}\n"
        f"Policy Type: {claim.policy_type}\n"
        f"Policy Holder: {claim.policy_holder_name}\n\n"
        f"CLAIM INFORMATION\n"
        f"Type: {claim.get_claim_type_display()}\n"
        f"Incident Date: {claim.incident_date}\n"
        f"Location: {claim.incident_location}\n"
        f"Description: {claim.description}\n\n"
        f"UPLOADED DOCUMENTS\n{doc_lines}\n"
    )


def generate_ai_summary(claim, documents: Iterable) -> str:
    api_key = os.getenv("OPENAI_API_KEY", "")
    template = build_template_summary(claim, documents)
    if not api_key:
        return template
    try:
        from openai import OpenAI

        client = OpenAI(api_key=api_key)
        prompt = (
            "You are an insurance claims assistant. Rewrite the following claim dossier into a "
            "clear, professional WhatsApp-ready summary for an administrator. Keep all facts, "
            "IDs, dates, and document links. Use short labeled sections.\n\n" + template
        )
        resp = client.chat.completions.create(
            model=os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
            messages=[{"role": "user", "content": prompt}],
            temperature=0.2,
            max_tokens=900,
        )
        text = (resp.choices[0].message.content or "").strip()
        return text or template
    except Exception as exc:  # noqa: BLE001
        logger.exception("OpenAI summary failed: %s", exc)
        return template


def admin_whatsapp_digits() -> str:
    """Admin inbox number for claim alerts (defaults to Nirmalyam business WhatsApp)."""
    raw = (
        os.getenv("ADMIN_WHATSAPP_TO", "")
        or getattr(settings, "ADMIN_WHATSAPP_TO", "")
        or "916238155582"
    )
    digits = re.sub(r"\D", "", str(raw).replace("whatsapp:", ""))
    if len(digits) == 10:
        digits = f"91{digits}"
    return digits


def document_public_url(doc, request=None) -> str:
    if getattr(doc, "cloud_url", ""):
        return doc.cloud_url
    token = getattr(doc, "access_token", "") or ""
    if token and request is not None:
        return request.build_absolute_uri(f"/api/insurance/claim-documents/{token}/")
    if token:
        frontend = getattr(settings, "FRONTEND_URL", "").rstrip("/")
        # Prefer API host from FRONTEND is wrong; use absolute media via settings
        api_base = os.getenv("PUBLIC_API_BASE", "").rstrip("/")
        if api_base:
            return f"{api_base}/api/insurance/claim-documents/{token}/"
    file_field = getattr(doc, "file", None)
    if file_field:
        try:
            url = file_field.url
        except ValueError:
            return ""
        if url.startswith("http"):
            return url
        if request is not None:
            return request.build_absolute_uri(url)
        return url
    return ""


def format_whatsapp_message(claim, documents: Iterable, summary: str, request=None) -> str:
    docs = list(documents)
    links = "\n".join(
        f"• {d.get_doc_type_display()}: {d.original_name}\n  {document_public_url(d, request) or '(file stored)'}"
        for d in docs
    ) or "• None"
    submitted = timezone.localtime(claim.created_at).strftime("%d %b %Y, %I:%M %p IST")
    return (
        f"*Nirmalyam Claim Assistance*\n"
        f"ID: *{claim.claim_id}*\n"
        f"Status: {claim.get_status_display()}\n"
        f"Submitted: {submitted}\n\n"
        f"*Customer*\n"
        f"Name: {claim.full_name}\n"
        f"Mobile: {claim.mobile}\n"
        f"Email: {claim.email}\n"
        f"Address: {claim.address}\n\n"
        f"*Policy*\n"
        f"Company: {claim.insurance_company}\n"
        f"Policy No: {claim.policy_number}\n"
        f"Type: {claim.policy_type}\n"
        f"Holder: {claim.policy_holder_name}\n\n"
        f"*Claim*\n"
        f"Type: {claim.get_claim_type_display()}\n"
        f"Incident: {claim.incident_date} @ {claim.incident_location}\n"
        f"Description: {claim.description[:800]}\n\n"
        f"*Documents*\n{links}\n\n"
        f"*Summary*\n{(summary or '')[:1200]}"
    )


def build_whatsapp_share_url(message: str, to_number: str | None = None) -> str:
    """Open WhatsApp (app/web) with a pre-filled claim message — works without Twilio."""
    from urllib.parse import quote

    digits = re.sub(r"\D", "", (to_number or admin_whatsapp_digits()).replace("whatsapp:", ""))
    if len(digits) == 10:
        digits = f"91{digits}"
    return f"https://wa.me/{digits}?text={quote(message[:3500])}"


def send_whatsapp_to_admin(message: str) -> tuple[bool, str]:
    """Send via Twilio / WhatsApp Cloud if configured. Returns (ok, error)."""
    sid = os.getenv("TWILIO_ACCOUNT_SID", "")
    token = os.getenv("TWILIO_AUTH_TOKEN", "")
    from_wa = os.getenv("TWILIO_WHATSAPP_FROM", "")
    to_wa = os.getenv("ADMIN_WHATSAPP_TO", "") or f"+{admin_whatsapp_digits()}"

    meta_token = os.getenv("WHATSAPP_CLOUD_TOKEN", "")
    meta_phone_id = os.getenv("WHATSAPP_PHONE_NUMBER_ID", "")
    meta_to = re.sub(r"\D", "", str(to_wa).replace("whatsapp:", ""))

    if sid and token and from_wa and to_wa:
        try:
            from twilio.rest import Client

            client = Client(sid, token)
            if not to_wa.startswith("whatsapp:"):
                to_wa = f"whatsapp:{to_wa}"
            if not from_wa.startswith("whatsapp:"):
                from_wa = f"whatsapp:{from_wa}"
            client.messages.create(body=message[:3500], from_=from_wa, to=to_wa)
            return True, ""
        except Exception as exc:  # noqa: BLE001
            logger.exception("Twilio WhatsApp failed: %s", exc)
            return False, str(exc)

    if meta_token and meta_phone_id and meta_to:
        try:
            import requests

            url = f"https://graph.facebook.com/v19.0/{meta_phone_id}/messages"
            payload = {
                "messaging_product": "whatsapp",
                "to": meta_to,
                "type": "text",
                "text": {"body": message[:3500]},
            }
            res = requests.post(
                url,
                headers={"Authorization": f"Bearer {meta_token}", "Content-Type": "application/json"},
                json=payload,
                timeout=30,
            )
            if res.status_code >= 400:
                return False, res.text
            return True, ""
        except Exception as exc:  # noqa: BLE001
            logger.exception("WhatsApp Cloud API failed: %s", exc)
            return False, str(exc)

    return False, "WhatsApp Cloud/Twilio API not set — using share link instead"



def send_whatsapp_to_number(to_number: str, message: str) -> tuple[bool, str]:
    """Send WhatsApp to an arbitrary number (customer updates)."""
    digits = re.sub(r"\D", "", to_number or "")
    if len(digits) == 10:
        digits = f"91{digits}"
    if not digits:
        return False, "Invalid mobile number"

    sid = os.getenv("TWILIO_ACCOUNT_SID", "")
    token = os.getenv("TWILIO_AUTH_TOKEN", "")
    from_wa = os.getenv("TWILIO_WHATSAPP_FROM", "")
    if sid and token and from_wa:
        try:
            from twilio.rest import Client

            client = Client(sid, token)
            to_wa = f"whatsapp:+{digits}"
            if not from_wa.startswith("whatsapp:"):
                from_wa = f"whatsapp:{from_wa}"
            client.messages.create(body=message[:3500], from_=from_wa, to=to_wa)
            return True, ""
        except Exception as exc:  # noqa: BLE001
            logger.exception("Twilio customer WhatsApp failed: %s", exc)
            return False, str(exc)

    meta_token = os.getenv("WHATSAPP_CLOUD_TOKEN", "")
    meta_phone_id = os.getenv("WHATSAPP_PHONE_NUMBER_ID", "")
    if meta_token and meta_phone_id:
        try:
            import requests

            url = f"https://graph.facebook.com/v19.0/{meta_phone_id}/messages"
            payload = {
                "messaging_product": "whatsapp",
                "to": digits,
                "type": "text",
                "text": {"body": message[:3500]},
            }
            res = requests.post(
                url,
                headers={"Authorization": f"Bearer {meta_token}", "Content-Type": "application/json"},
                json=payload,
                timeout=30,
            )
            if res.status_code >= 400:
                return False, res.text
            return True, ""
        except Exception as exc:  # noqa: BLE001
            logger.exception("WhatsApp Cloud customer send failed: %s", exc)
            return False, str(exc)

    return False, "WhatsApp not configured"


def send_claim_email(to_email: str, subject: str, body: str) -> tuple[bool, str]:
    if not to_email:
        return False, "No email address"
    try:
        from django.core.mail import send_mail

        from_email = os.getenv("DEFAULT_FROM_EMAIL", "noreply@nirmalyaminsurance.com")
        send_mail(subject, body, from_email, [to_email], fail_silently=False)
        return True, ""
    except Exception as exc:  # noqa: BLE001
        logger.exception("Email send failed: %s", exc)
        return False, str(exc)


def absolute_media_url(request, file_field) -> str:
    if not file_field:
        return ""
    try:
        url = file_field.url
    except ValueError:
        return ""
    if url.startswith("http"):
        return url
    if request is None:
        return url
    return request.build_absolute_uri(url)
