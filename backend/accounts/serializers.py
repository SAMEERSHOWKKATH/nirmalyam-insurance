from django.contrib.auth import get_user_model
from django.conf import settings
from rest_framework import serializers
from rest_framework_simplejwt.tokens import RefreshToken
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = (
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "phone",
            "role",
            "is_staff",
            "language",
            "email_notifications",
            "sms_notifications",
            "avatar_url",
            "google_sub",
        )
        read_only_fields = ("id", "role", "is_staff", "google_sub", "avatar_url")


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ("username", "email", "password", "first_name", "last_name", "phone")

    def create(self, validated_data):
        email = validated_data.get("email") or ""
        if email and not validated_data.get("username"):
            validated_data["username"] = email.split("@")[0][:40]
        return User.objects.create_user(**validated_data, role=User.Role.CUSTOMER)


class GoogleAuthSerializer(serializers.Serializer):
    credential = serializers.CharField(
        help_text="Google ID token from Google Identity Services"
    )

    def validate(self, attrs):
        client_id = getattr(settings, "GOOGLE_CLIENT_ID", "") or ""
        if not client_id:
            raise serializers.ValidationError(
                "Google login is not configured. Set GOOGLE_CLIENT_ID on the server."
            )

        token = attrs["credential"]
        try:
            idinfo = id_token.verify_oauth2_token(
                token,
                google_requests.Request(),
                client_id,
                clock_skew_in_seconds=10,
            )
        except ValueError as exc:
            raise serializers.ValidationError(f"Invalid Google token: {exc}") from exc

        if idinfo.get("iss") not in ("accounts.google.com", "https://accounts.google.com"):
            raise serializers.ValidationError("Invalid token issuer.")

        email = idinfo.get("email")
        if not email or not idinfo.get("email_verified", False):
            raise serializers.ValidationError("Google account email is not verified.")

        attrs["idinfo"] = idinfo
        return attrs

    def create_or_update_user(self):
        idinfo = self.validated_data["idinfo"]
        sub = idinfo["sub"]
        email = idinfo["email"]
        given = idinfo.get("given_name", "")
        family = idinfo.get("family_name", "")
        picture = idinfo.get("picture", "")

        user = User.objects.filter(google_sub=sub).first()
        if not user:
            user = User.objects.filter(email__iexact=email).first()

        if user:
            changed = False
            if not user.google_sub:
                user.google_sub = sub
                changed = True
            if picture and user.avatar_url != picture:
                user.avatar_url = picture
                changed = True
            if given and not user.first_name:
                user.first_name = given
                changed = True
            if family and not user.last_name:
                user.last_name = family
                changed = True
            if changed:
                user.save()
        else:
            base_username = email.split("@")[0][:30]
            username = base_username
            i = 1
            while User.objects.filter(username=username).exists():
                username = f"{base_username}{i}"
                i += 1
            user = User.objects.create_user(
                username=username,
                email=email,
                first_name=given,
                last_name=family,
                google_sub=sub,
                avatar_url=picture or "",
                role=User.Role.CUSTOMER,
            )
            user.set_unusable_password()
            user.save(update_fields=["password"])

        refresh = RefreshToken.for_user(user)
        return {
            "user": UserSerializer(user).data,
            "access": str(refresh.access_token),
            "refresh": str(refresh),
        }
