from django.contrib import admin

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


class ClaimAssistanceDocumentInline(admin.TabularInline):
    model = ClaimAssistanceDocument
    extra = 0
    readonly_fields = ("uploaded_at",)


class ClaimAssistanceNoteInline(admin.TabularInline):
    model = ClaimAssistanceNote
    extra = 0
    readonly_fields = ("created_at",)


@admin.register(ClaimAssistance)
class ClaimAssistanceAdmin(admin.ModelAdmin):
    list_display = (
        "claim_id",
        "full_name",
        "mobile",
        "insurance_company",
        "policy_number",
        "claim_type",
        "status",
        "created_at",
    )
    list_filter = ("status", "claim_type", "created_at")
    search_fields = ("claim_id", "full_name", "policy_number", "mobile", "email")
    inlines = [ClaimAssistanceDocumentInline, ClaimAssistanceNoteInline]


admin.site.register(Policy)
admin.site.register(Claim)
admin.site.register(Lead)
admin.site.register(Payment)
admin.site.register(Document)
admin.site.register(SupportTicket)
admin.site.register(Appointment)
