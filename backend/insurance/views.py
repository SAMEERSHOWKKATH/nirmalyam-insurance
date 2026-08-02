from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response
from django.db.models import Count
from django.http import FileResponse, Http404, HttpResponse
from django.shortcuts import get_object_or_404, redirect
from django.utils import timezone
import uuid

from .claim_services import (
    build_whatsapp_share_url,
    format_whatsapp_message,
    generate_ai_summary,
    generate_claim_id,
    send_claim_email,
    send_whatsapp_to_admin,
    send_whatsapp_to_number,
    upload_to_cloudinary,
    validate_upload,
)
from .models import (
    Appointment,
    Claim,
    ClaimAssistance,
    ClaimAssistanceDocument,
    ClaimAssistanceNote,
    Document,
    Lead,
    Payment,
    Policy,
    SupportTicket,
)
from .serializers import (
    AppointmentSerializer,
    ClaimAssistanceCreateSerializer,
    ClaimAssistanceNoteSerializer,
    ClaimAssistanceSerializer,
    ClaimSerializer,
    DocumentSerializer,
    LeadSerializer,
    PaymentSerializer,
    PolicySerializer,
    SupportTicketSerializer,
)


class IsOwnerOrStaff(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.user.is_staff or getattr(request.user, "role", "") in {"admin", "advisor", "staff"}:
            return True
        return getattr(obj, "customer_id", None) == request.user.id


class PolicyViewSet(viewsets.ModelViewSet):
    serializer_class = PolicySerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrStaff]
    search_fields = ["policy_number", "policy_type", "partner_brand"]

    def get_queryset(self):
        qs = Policy.objects.select_related("customer")
        user = self.request.user
        if user.is_staff or user.role in {"admin", "advisor", "staff"}:
            return qs
        return qs.filter(customer=user)

    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


class ClaimViewSet(viewsets.ModelViewSet):
    serializer_class = ClaimSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrStaff]

    def get_queryset(self):
        qs = Claim.objects.select_related("customer", "policy")
        user = self.request.user
        if user.is_staff or user.role in {"admin", "advisor", "staff"}:
            return qs
        return qs.filter(customer=user)

    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


class LeadViewSet(viewsets.ModelViewSet):
    queryset = Lead.objects.all()
    serializer_class = LeadSerializer

    def get_permissions(self):
        if self.action == "create":
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]


class PaymentViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = PaymentSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrStaff]

    def get_queryset(self):
        qs = Payment.objects.all()
        user = self.request.user
        if user.is_staff or user.role in {"admin", "staff"}:
            return qs
        return qs.filter(customer=user)

    @action(detail=True, methods=["get"])
    def receipt(self, request, pk=None):
        payment = self.get_object()
        return Response(
            {
                "id": payment.id,
                "amount": str(payment.amount),
                "purpose": payment.purpose,
                "status": payment.status,
                "qr_payload": f"NIRMALYAM-PAY-{payment.id}",
            }
        )


class DocumentViewSet(viewsets.ModelViewSet):
    serializer_class = DocumentSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrStaff]

    def get_queryset(self):
        qs = Document.objects.all()
        user = self.request.user
        if user.is_staff or user.role in {"admin", "advisor", "staff"}:
            return qs
        return qs.filter(customer=user)

    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


class SupportTicketViewSet(viewsets.ModelViewSet):
    serializer_class = SupportTicketSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrStaff]

    def get_queryset(self):
        qs = SupportTicket.objects.all()
        user = self.request.user
        if user.is_staff or user.role in {"admin", "staff"}:
            return qs
        return qs.filter(customer=user)

    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.all()
    serializer_class = AppointmentSerializer

    def get_permissions(self):
        if self.action == "create":
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]


def _is_admin(user):
    return bool(
        user
        and user.is_authenticated
        and (user.is_staff or getattr(user, "role", "") in {"admin", "advisor", "staff"})
    )


class ClaimAssistanceViewSet(viewsets.ModelViewSet):
    """Public create (multipart) + admin manage claims assistance requests."""

    queryset = ClaimAssistance.objects.prefetch_related("documents", "admin_notes").all()
    serializer_class = ClaimAssistanceSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    search_fields = ["claim_id", "full_name", "policy_number", "mobile", "email"]
    filterset_fields = ["status", "claim_type"]
    ordering_fields = ["created_at", "updated_at", "incident_date"]

    def get_permissions(self):
        if self.action in {"create", "doc_types"}:
            return [permissions.AllowAny()]
        return [permissions.IsAuthenticated()]

    def get_queryset(self):
        qs = super().get_queryset()
        if not _is_admin(self.request.user):
            return qs.none()
        status_q = self.request.query_params.get("status")
        if status_q:
            qs = qs.filter(status=status_q)
        return qs

    @action(detail=False, methods=["get"], permission_classes=[permissions.AllowAny])
    def doc_types(self, request):
        return Response(
            [{"value": c.value, "label": c.label} for c in ClaimAssistanceDocument.DocType]
        )

    def create(self, request, *args, **kwargs):
        data = request.data.copy()
        serializer = ClaimAssistanceCreateSerializer(data=data)
        serializer.is_valid(raise_exception=True)
        payload = serializer.validated_data

        mobile = payload["mobile"]
        if mobile.startswith("+91"):
            mobile = mobile[3:]
        mobile = mobile[-10:]

        claim = ClaimAssistance.objects.create(
            claim_id=generate_claim_id(),
            full_name=payload["full_name"].strip(),
            mobile=mobile,
            email=payload["email"].strip().lower(),
            address=payload["address"].strip(),
            insurance_company=payload["insurance_company"].strip(),
            policy_number=payload["policy_number"].strip(),
            policy_type=payload["policy_type"].strip(),
            policy_holder_name=payload["policy_holder_name"].strip(),
            claim_type=payload["claim_type"],
            incident_date=payload["incident_date"],
            incident_location=payload["incident_location"].strip(),
            description=payload["description"].strip(),
            status=ClaimAssistance.Status.PENDING,
        )

        # Files can arrive as files[] with matching doc_types[]
        files = request.FILES.getlist("files") or request.FILES.getlist("documents")
        doc_types = request.data.getlist("doc_types") if hasattr(request.data, "getlist") else []
        if not doc_types and files:
            doc_types = [ClaimAssistanceDocument.DocType.OTHER] * len(files)

        errors = []
        for idx, uploaded in enumerate(files):
            try:
                validate_upload(uploaded.name, uploaded.size)
                doc_type = (
                    doc_types[idx]
                    if idx < len(doc_types)
                    else ClaimAssistanceDocument.DocType.OTHER
                )
                if doc_type not in ClaimAssistanceDocument.DocType.values:
                    doc_type = ClaimAssistanceDocument.DocType.OTHER

                cloud_url = upload_to_cloudinary(uploaded, folder=f"nirmalyam/claims/{claim.claim_id}")
                # rewind after cloudinary may consume stream
                try:
                    uploaded.seek(0)
                except Exception:  # noqa: BLE001
                    pass

                raw = uploaded.read()
                try:
                    uploaded.seek(0)
                except Exception:  # noqa: BLE001
                    pass

                ClaimAssistanceDocument.objects.create(
                    claim=claim,
                    doc_type=doc_type,
                    original_name=uploaded.name,
                    file=uploaded,
                    file_data=raw or None,
                    cloud_url=cloud_url,
                    access_token=uuid.uuid4().hex,
                    mime_type=getattr(uploaded, "content_type", "") or "",
                    size_bytes=uploaded.size or len(raw) or 0,
                )
            except Exception as exc:  # noqa: BLE001
                errors.append(f"{uploaded.name}: {exc}")

        docs = list(claim.documents.all())
        summary = generate_ai_summary(claim, docs)
        claim.ai_summary = summary
        wa_msg = format_whatsapp_message(claim, docs, summary, request=request)
        ok, err = send_whatsapp_to_admin(wa_msg)
        share_url = build_whatsapp_share_url(wa_msg)
        # Share link always works without Twilio; only keep real API failures as errors
        claim.whatsapp_sent = bool(ok or share_url)
        claim.whatsapp_error = "" if (ok or share_url) else (err or "")
        claim.save(update_fields=["ai_summary", "whatsapp_sent", "whatsapp_error", "updated_at"])

        out = ClaimAssistanceSerializer(claim, context={"request": request}).data
        out["whatsapp_url"] = share_url
        out["whatsapp_method"] = "api" if ok else "share_link"
        if errors:
            out["upload_warnings"] = errors
        return Response(out, status=status.HTTP_201_CREATED)

    def partial_update(self, request, *args, **kwargs):
        if not _is_admin(request.user):
            return Response({"detail": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        claim = self.get_object()
        allowed = {"status"}
        for key, val in request.data.items():
            if key in allowed:
                setattr(claim, key, val)
        claim.save()
        return Response(ClaimAssistanceSerializer(claim, context={"request": request}).data)

    @action(detail=True, methods=["post"])
    def notes(self, request, pk=None):
        if not _is_admin(request.user):
            return Response({"detail": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        claim = self.get_object()
        note_text = (request.data.get("note") or "").strip()
        if not note_text:
            return Response({"detail": "note required"}, status=status.HTTP_400_BAD_REQUEST)
        note = ClaimAssistanceNote.objects.create(claim=claim, author=request.user, note=note_text)
        return Response(ClaimAssistanceNoteSerializer(note).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"])
    def notify_whatsapp(self, request, pk=None):
        if not _is_admin(request.user):
            return Response({"detail": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        claim = self.get_object()
        custom = (request.data.get("message") or "").strip()
        target = (request.data.get("target") or "admin").strip().lower()
        docs = list(claim.documents.all())
        message = custom or format_whatsapp_message(
            claim, docs, claim.ai_summary or "", request=request
        )
        if target == "customer":
            ok, err = send_whatsapp_to_number(claim.mobile, message)
            share_url = build_whatsapp_share_url(message, to_number=claim.mobile)
        else:
            ok, err = send_whatsapp_to_admin(message)
            share_url = build_whatsapp_share_url(message)
            # Share link is the normal delivery path when Cloud API is not configured
            claim.whatsapp_sent = True
            claim.whatsapp_error = "" if (ok or share_url) else (err or "")
            claim.save(update_fields=["whatsapp_sent", "whatsapp_error", "updated_at"])
        return Response(
            {
                "ok": True,
                "api_sent": ok,
                "error": "" if (ok or share_url) else err,
                "method": "api" if ok else "share_link",
                "whatsapp_url": share_url,
                "message": message,
            }
        )

    @action(detail=True, methods=["post"])
    def notify_email(self, request, pk=None):
        if not _is_admin(request.user):
            return Response({"detail": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        claim = self.get_object()
        custom = (request.data.get("message") or "").strip()
        subject = (request.data.get("subject") or f"Claim update · {claim.claim_id}").strip()
        body = custom or (
            f"Dear {claim.full_name},\n\n"
            f"Update on your Claim Assistance request {claim.claim_id}.\n"
            f"Current status: {claim.get_status_display()}\n\n"
            f"{claim.ai_summary or ''}\n\n"
            f"Regards,\nNirmalyam Insurance"
        )
        ok, err = send_claim_email(claim.email, subject, body)
        return Response({"ok": ok, "error": err})

    @action(detail=True, methods=["get"])
    def export_pdf(self, request, pk=None):
        """Simple printable HTML export (open/print to PDF in browser)."""
        if not _is_admin(request.user):
            return Response({"detail": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        claim = self.get_object()
        docs = list(claim.documents.all())
        doc_html = "".join(
            f"<li>{d.get_doc_type_display()}: {d.original_name}</li>" for d in docs
        ) or "<li>None</li>"
        html = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><title>{claim.claim_id}</title>
        <style>body{{font-family:system-ui,sans-serif;padding:32px;color:#111}}
        h1{{color:#1f3d7a}} section{{margin:18px 0}} .label{{font-weight:600}}</style></head>
        <body><h1>Claim Assistance · {claim.claim_id}</h1>
        <p>Status: {claim.get_status_display()} · Submitted: {timezone.localtime(claim.created_at)}</p>
        <section><h2>Customer</h2>
        <p>{claim.full_name}<br>{claim.mobile}<br>{claim.email}<br>{claim.address}</p></section>
        <section><h2>Policy</h2>
        <p>{claim.insurance_company} · {claim.policy_number}<br>{claim.policy_type}<br>Holder: {claim.policy_holder_name}</p></section>
        <section><h2>Claim</h2>
        <p>{claim.get_claim_type_display()} · {claim.incident_date} @ {claim.incident_location}</p>
        <p>{claim.description}</p></section>
        <section><h2>Documents</h2><ul>{doc_html}</ul></section>
        <section><h2>AI Summary</h2><pre style="white-space:pre-wrap">{claim.ai_summary or ''}</pre></section>
        </body></html>"""
        resp = HttpResponse(html, content_type="text/html")
        resp["Content-Disposition"] = f'inline; filename="{claim.claim_id}.html"'
        return resp

    @action(detail=False, methods=["get"])
    def stats(self, request):
        if not _is_admin(request.user):
            return Response({"detail": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        qs = ClaimAssistance.objects.all()
        by_status = {row["status"]: row["c"] for row in qs.values("status").annotate(c=Count("id"))}
        by_type = {row["claim_type"]: row["c"] for row in qs.values("claim_type").annotate(c=Count("id"))}
        return Response(
            {
                "total": qs.count(),
                "pending": qs.filter(status=ClaimAssistance.Status.PENDING).count(),
                "approved": qs.filter(status=ClaimAssistance.Status.APPROVED).count(),
                "rejected": qs.filter(status=ClaimAssistance.Status.REJECTED).count(),
                "need_documents": qs.filter(status=ClaimAssistance.Status.NEED_DOCS).count(),
                "by_status": by_status,
                "by_type": by_type,
                "this_month": qs.filter(created_at__gte=timezone.now().replace(day=1, hour=0, minute=0)).count(),
            }
        )

    @action(detail=False, methods=["get"])
    def export_excel(self, request):
        if not _is_admin(request.user):
            return Response({"detail": "Admin only"}, status=status.HTTP_403_FORBIDDEN)
        from openpyxl import Workbook

        wb = Workbook()
        ws = wb.active
        ws.title = "Claims"
        ws.append(
            [
                "Claim ID",
                "Name",
                "Mobile",
                "Email",
                "Insurer",
                "Policy No",
                "Claim Type",
                "Status",
                "Incident Date",
                "Submitted",
            ]
        )
        for c in self.get_queryset():
            ws.append(
                [
                    c.claim_id,
                    c.full_name,
                    c.mobile,
                    c.email,
                    c.insurance_company,
                    c.policy_number,
                    c.get_claim_type_display(),
                    c.get_status_display(),
                    str(c.incident_date),
                    timezone.localtime(c.created_at).isoformat(),
                ]
            )
        resp = HttpResponse(
            content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        )
        resp["Content-Disposition"] = 'attachment; filename="claim-assistance.xlsx"'
        wb.save(resp)
        return resp


@api_view(["GET", "HEAD"])
@permission_classes([permissions.AllowAny])
def claim_document_download(request, token: str):
    """Public secure download for WhatsApp / admin preview links."""
    doc = get_object_or_404(ClaimAssistanceDocument, access_token=token)
    filename = doc.original_name or "document"
    content_type = doc.mime_type or "application/octet-stream"

    if doc.cloud_url:
        return redirect(doc.cloud_url)

    if doc.file_data:
        response = HttpResponse(bytes(doc.file_data), content_type=content_type)
        response["Content-Disposition"] = f'inline; filename="{filename}"'
        response["Content-Length"] = str(len(doc.file_data))
        return response

    if doc.file:
        try:
            return FileResponse(doc.file.open("rb"), as_attachment=False, filename=filename, content_type=content_type)
        except Exception as exc:  # noqa: BLE001
            raise Http404("File missing from storage") from exc

    raise Http404("Document file not available")

