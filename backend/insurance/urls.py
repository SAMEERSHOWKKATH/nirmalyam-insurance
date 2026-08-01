from rest_framework.routers import DefaultRouter

from .views import (
    AppointmentViewSet,
    ClaimViewSet,
    DocumentViewSet,
    LeadViewSet,
    PaymentViewSet,
    PolicyViewSet,
    SupportTicketViewSet,
)

router = DefaultRouter()
router.register("policies", PolicyViewSet, basename="policies")
router.register("claims", ClaimViewSet, basename="claims")
router.register("leads", LeadViewSet, basename="leads")
router.register("payments", PaymentViewSet, basename="payments")
router.register("documents", DocumentViewSet, basename="documents")
router.register("tickets", SupportTicketViewSet, basename="tickets")
router.register("appointments", AppointmentViewSet, basename="appointments")

urlpatterns = router.urls
