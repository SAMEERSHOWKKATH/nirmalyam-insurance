from rest_framework import permissions, serializers, viewsets
from rest_framework.routers import DefaultRouter

from .models import Notification, ServiceRequest


class ServiceRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceRequest
        fields = "__all__"
        read_only_fields = ("customer", "status")


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = "__all__"
        read_only_fields = ("user",)


class ServiceRequestViewSet(viewsets.ModelViewSet):
    serializer_class = ServiceRequestSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = ServiceRequest.objects.all()
        user = self.request.user
        if user.is_staff or getattr(user, "role", "") in {"admin", "advisor", "staff"}:
            return qs
        return qs.filter(customer=user)

    def perform_create(self, serializer):
        serializer.save(customer=self.request.user)


class NotificationViewSet(viewsets.ModelViewSet):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]
    http_method_names = ["get", "patch", "head", "options"]

    def get_queryset(self):
        return Notification.objects.filter(user=self.request.user)


router = DefaultRouter()
router.register("requests", ServiceRequestViewSet, basename="service-requests")
router.register("notifications", NotificationViewSet, basename="notifications")
urlpatterns = router.urls
