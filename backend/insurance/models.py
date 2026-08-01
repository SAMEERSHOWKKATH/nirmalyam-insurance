from django.conf import settings
from django.db import models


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
