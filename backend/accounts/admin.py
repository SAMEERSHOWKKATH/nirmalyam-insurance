from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin

from .models import AuditLog, User


@admin.register(User)
class UserAdmin(DjangoUserAdmin):
    fieldsets = DjangoUserAdmin.fieldsets + (
        (
            "Nirmalyam",
            {
                "fields": (
                    "role",
                    "phone",
                    "language",
                    "email_notifications",
                    "sms_notifications",
                    "google_sub",
                    "avatar_url",
                )
            },
        ),
    )
    list_display = ("username", "email", "role", "phone", "google_sub", "is_staff")
    list_filter = ("role", "is_staff", "is_superuser")
    search_fields = ("username", "email", "phone", "google_sub")


@admin.register(AuditLog)
class AuditLogAdmin(admin.ModelAdmin):
    list_display = ("action", "actor", "entity", "entity_id", "created_at")
    list_filter = ("entity",)
