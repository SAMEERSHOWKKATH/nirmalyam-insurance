from django.conf import settings
from django.db import models
import uuid


class Policy(models.Model):
    class Status(models.TextChoices):
        ACTIVE = "active", "Active"
        EXPIRED = "expired", "Expired"
        PENDING = "pending", "Pending"

    customer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="policies")
    policy_number = models.CharField(max_length=64, unique=True)
    policy_type = models.CharField(max_length=100)
    partner_brand = models.CharField(max_length=100, help_text="Advisory partner brand display name")
    premium_amount = models.DecimalField(max_digits=12, decimal_places=2)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.ACTIVE)
    starts_on = models.DateField(null=True, blank=True)
    expires_on = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.policy_number


class Claim(models.Model):
    class Stage(models.TextChoices):
        CONSULTATION = "consultation", "Consultation"
        DOCUMENTS = "documents", "Document Collection"
        SUBMISSION = "submission", "Claim Submission"
        SETTLEMENT = "settlement", "Settlement Support"
        CLOSED = "closed", "Closed"

    customer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="claims")
    policy = models.ForeignKey(Policy, on_delete=models.SET_NULL, null=True, blank=True)
    claim_number = models.CharField(max_length=64, unique=True)
    stage = models.CharField(max_length=30, choices=Stage.choices, default=Stage.CONSULTATION)
    progress = models.PositiveIntegerField(default=10)
    notes = models.TextField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)


class Lead(models.Model):
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True)
    service_interest = models.CharField(max_length=100, blank=True)
    message = models.TextField()
    source = models.CharField(max_length=50, default="website")
    status = models.CharField(max_length=30, default="new")
    created_at = models.DateTimeField(auto_now_add=True)


class Payment(models.Model):
    customer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="payments")
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    purpose = models.CharField(max_length=200)
    method = models.CharField(max_length=50, default="razorpay")
    razorpay_order_id = models.CharField(max_length=100, blank=True)
    razorpay_payment_id = models.CharField(max_length=100, blank=True)
    status = models.CharField(max_length=30, default="created")
    created_at = models.DateTimeField(auto_now_add=True)


class Document(models.Model):
    customer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="documents")
    title = models.CharField(max_length=200)
    file = models.FileField(upload_to="documents/")
    category = models.CharField(max_length=50, default="general")
    created_at = models.DateTimeField(auto_now_add=True)


class SupportTicket(models.Model):
    customer = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="tickets")
    subject = models.CharField(max_length=200)
    category = models.CharField(max_length=50, default="other")
    body = models.TextField()
    status = models.CharField(max_length=30, default="open")
    created_at = models.DateTimeField(auto_now_add=True)


class Appointment(models.Model):
    customer = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="appointments", null=True, blank=True
    )
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=20)
    preferred_at = models.DateTimeField()
    service = models.CharField(max_length=100, blank=True)
    notes = models.TextField(blank=True)
    status = models.CharField(max_length=30, default="scheduled")
    created_at = models.DateTimeField(auto_now_add=True)


class ClaimAssistance(models.Model):
    class ClaimType(models.TextChoices):
        HEALTH = "health", "Health"
        MOTOR = "motor", "Motor"
        LIFE = "life", "Life"
        TRAVEL = "travel", "Travel"
        HOME = "home", "Home"
        FIRE = "fire", "Fire"
        MARINE = "marine", "Marine"
        OTHER = "other", "Other"

    class Status(models.TextChoices):
        PENDING = "pending_review", "Pending Review"
        IN_REVIEW = "in_review", "In Review"
        APPROVED = "approved", "Approved"
        REJECTED = "rejected", "Rejected"
        NEED_DOCS = "need_documents", "Request Additional Documents"
        CLOSED = "closed", "Closed"

    claim_id = models.CharField(max_length=32, unique=True, db_index=True)
    # Personal
    full_name = models.CharField(max_length=160)
    mobile = models.CharField(max_length=20)
    email = models.EmailField()
    address = models.TextField()
    # Policy
    insurance_company = models.CharField(max_length=160)
    policy_number = models.CharField(max_length=64, db_index=True)
    policy_type = models.CharField(max_length=100)
    policy_holder_name = models.CharField(max_length=160)
    # Claim
    claim_type = models.CharField(max_length=30, choices=ClaimType.choices)
    incident_date = models.DateField()
    incident_location = models.CharField(max_length=255)
    description = models.TextField()
    # Workflow
    status = models.CharField(max_length=30, choices=Status.choices, default=Status.PENDING)
    ai_summary = models.TextField(blank=True)
    whatsapp_sent = models.BooleanField(default=False)
    whatsapp_error = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.claim_id


class ClaimAssistanceDocument(models.Model):
    class DocType(models.TextChoices):
        POLICY_COPY = "policy_copy", "Policy Copy"
        ID_PROOF = "id_proof", "Aadhaar / PAN"
        CLAIM_FORM = "claim_form", "Claim Form"
        FIR = "fir", "FIR"
        MEDICAL_BILLS = "medical_bills", "Medical Bills"
        HOSPITAL_REPORTS = "hospital_reports", "Hospital Reports"
        VEHICLE_RC = "vehicle_rc", "Vehicle RC"
        DRIVING_LICENCE = "driving_licence", "Driving Licence"
        MEDIA = "media", "Photos / Videos"
        OTHER = "other", "Other Supporting Documents"

    claim = models.ForeignKey(ClaimAssistance, on_delete=models.CASCADE, related_name="documents")
    doc_type = models.CharField(max_length=40, choices=DocType.choices, default=DocType.OTHER)
    original_name = models.CharField(max_length=255)
    file = models.FileField(upload_to="claim_assistance/%Y/%m/", blank=True)
    # Persist bytes in Postgres so files survive Render's ephemeral disk
    file_data = models.BinaryField(blank=True, null=True, editable=False)
    cloud_url = models.URLField(max_length=500, blank=True)
    access_token = models.CharField(max_length=64, unique=True, db_index=True, blank=True)
    mime_type = models.CharField(max_length=100, blank=True)
    size_bytes = models.PositiveIntegerField(default=0)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.access_token:
            self.access_token = uuid.uuid4().hex
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.claim.claim_id} · {self.original_name}"


class ClaimAssistanceNote(models.Model):
    claim = models.ForeignKey(ClaimAssistance, on_delete=models.CASCADE, related_name="admin_notes")
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True
    )
    note = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

