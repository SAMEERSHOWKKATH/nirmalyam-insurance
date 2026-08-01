from django.contrib.auth import get_user_model
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView

User = get_user_model()


class EmailOrUsernameTokenSerializer(TokenObtainPairSerializer):
    """Allow login with username OR email in the `username` field."""

    def validate(self, attrs):
        login = attrs.get("username", "")
        if "@" in login:
            user = User.objects.filter(email__iexact=login).first()
            if user:
                attrs["username"] = user.username
        return super().validate(attrs)


class EmailOrUsernameTokenView(TokenObtainPairView):
    serializer_class = EmailOrUsernameTokenSerializer
