from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import (
    AppointmentViewSet,
    ClaimAssistanceViewSet,
    ClaimViewSet,
    DocumentViewSet,
    LeadViewSet,
    PaymentViewSet,
    PolicyViewSet,
    SupportTicketViewSet,
    claim_document_download,
)

router = DefaultRouter()
router.register("policies", PolicyViewSet, basename="policies")
router.register("claims", ClaimViewSet, basename="claims")
router.register("claim-assistance", ClaimAssistanceViewSet, basename="claim-assistance")
router.register("leads", LeadViewSet, basename="leads")
router.register("payments", PaymentViewSet, basename="payments")
router.register("documents", DocumentViewSet, basename="documents")
router.register("tickets", SupportTicketViewSet, basename="tickets")
router.register("appointments", AppointmentViewSet, basename="appointments")

urlpatterns = [
    path("claim-documents/<str:token>/", claim_document_download, name="claim-document-download"),
    *router.urls,
]
