from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Appointment, Claim, Document, Lead, Payment, Policy, SupportTicket
from .serializers import (
    AppointmentSerializer,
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
