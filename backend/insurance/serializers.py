from rest_framework import serializers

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


class PolicySerializer(serializers.ModelSerializer):
    class Meta:
        model = Policy
        fields = "__all__"
        read_only_fields = ("customer",)


class ClaimSerializer(serializers.ModelSerializer):
    class Meta:
        model = Claim
        fields = "__all__"
        read_only_fields = ("customer",)


class LeadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lead
        fields = "__all__"
        read_only_fields = ("status",)


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = "__all__"
        read_only_fields = ("customer", "razorpay_order_id", "razorpay_payment_id", "status")


class DocumentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Document
        fields = "__all__"
        read_only_fields = ("customer",)


class SupportTicketSerializer(serializers.ModelSerializer):
    class Meta:
        model = SupportTicket
        fields = "__all__"
        read_only_fields = ("customer", "status")


class AppointmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appointment
        fields = "__all__"


class ClaimAssistanceDocumentSerializer(serializers.ModelSerializer):
    doc_type_label = serializers.CharField(source="get_doc_type_display", read_only=True)
    download_url = serializers.SerializerMethodField()

    class Meta:
        model = ClaimAssistanceDocument
        fields = (
            "id",
            "doc_type",
            "doc_type_label",
            "original_name",
            "cloud_url",
            "download_url",
            "mime_type",
            "size_bytes",
            "uploaded_at",
        )

    def get_download_url(self, obj):
        request = self.context.get("request")
        if obj.cloud_url:
            return obj.cloud_url
        if obj.access_token and request:
            return request.build_absolute_uri(
                f"/api/insurance/claim-documents/{obj.access_token}/"
            )
        if obj.file and request:
            return request.build_absolute_uri(obj.file.url)
        if obj.file:
            return obj.file.url
        return ""


class ClaimAssistanceNoteSerializer(serializers.ModelSerializer):
    author_name = serializers.SerializerMethodField()

    class Meta:
        model = ClaimAssistanceNote
        fields = ("id", "note", "author", "author_name", "created_at")
        read_only_fields = ("author", "created_at")

    def get_author_name(self, obj):
        if not obj.author:
            return "Admin"
        return obj.author.get_full_name() or obj.author.username


class ClaimAssistanceSerializer(serializers.ModelSerializer):
    documents = ClaimAssistanceDocumentSerializer(many=True, read_only=True)
    admin_notes = ClaimAssistanceNoteSerializer(many=True, read_only=True)
    status_label = serializers.CharField(source="get_status_display", read_only=True)
    claim_type_label = serializers.CharField(source="get_claim_type_display", read_only=True)

    class Meta:
        model = ClaimAssistance
        fields = (
            "id",
            "claim_id",
            "full_name",
            "mobile",
            "email",
            "address",
            "insurance_company",
            "policy_number",
            "policy_type",
            "policy_holder_name",
            "claim_type",
            "claim_type_label",
            "incident_date",
            "incident_location",
            "description",
            "status",
            "status_label",
            "ai_summary",
            "whatsapp_sent",
            "whatsapp_error",
            "documents",
            "admin_notes",
            "created_at",
            "updated_at",
        )
        read_only_fields = (
            "claim_id",
            "status",
            "ai_summary",
            "whatsapp_sent",
            "whatsapp_error",
            "created_at",
            "updated_at",
        )


class ClaimAssistanceCreateSerializer(serializers.Serializer):
    full_name = serializers.CharField(max_length=160)
    mobile = serializers.RegexField(regex=r"^(\+91)?[6-9]\d{9}$")
    email = serializers.EmailField()
    address = serializers.CharField()
    insurance_company = serializers.CharField(max_length=160)
    policy_number = serializers.CharField(max_length=64)
    policy_type = serializers.CharField(max_length=100)
    policy_holder_name = serializers.CharField(max_length=160)
    claim_type = serializers.ChoiceField(choices=ClaimAssistance.ClaimType.choices)
    incident_date = serializers.DateField()
    incident_location = serializers.CharField(max_length=255)
    description = serializers.CharField()
