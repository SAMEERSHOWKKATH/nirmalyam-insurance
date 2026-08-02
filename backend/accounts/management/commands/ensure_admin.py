import os

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand


class Command(BaseCommand):
    help = "Create or update a staff admin from ADMIN_BOOTSTRAP_* env vars (idempotent)."

    def handle(self, *args, **options):
        username = os.getenv("ADMIN_BOOTSTRAP_USERNAME", "").strip()
        password = os.getenv("ADMIN_BOOTSTRAP_PASSWORD", "").strip()
        email = os.getenv("ADMIN_BOOTSTRAP_EMAIL", "admin@nirmalyaminsurance.com").strip()
        if not username or not password:
            self.stdout.write("Skipping ensure_admin (ADMIN_BOOTSTRAP_USERNAME/PASSWORD not set).")
            return

        User = get_user_model()
        user, created = User.objects.get_or_create(
            username=username,
            defaults={"email": email, "is_staff": True, "is_superuser": True},
        )
        user.email = email or user.email
        user.is_staff = True
        user.is_superuser = True
        if hasattr(user, "role"):
            user.role = "admin"
        user.set_password(password)
        user.save()
        self.stdout.write(self.style.SUCCESS(f"Admin {'created' if created else 'updated'}: {username}"))
