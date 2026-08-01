from django.conf import settings
from django.db import models


class ServiceRequest(models.Model):
    class Kind(models.TextChoices):
        INSURANCE = "insurance", "Insurance"
        PASSPORT = "passport", "Passport"
        PAN = "pan", "PAN"
        LOAN = "loan", "Loan"
        OTHER = "other", "Other"

    customer = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="service_requests"
    )
    kind = models.CharField(max_length=30, choices=Kind.choices)
    subtype = models.CharField(max_length=100)
    details = models.TextField(blank=True)
    status = models.CharField(max_length=30, default="submitted")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class Notification(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="notifications")
    title = models.CharField(max_length=200)
    body = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
