from django.apps import AppConfig
from django.db.models.signals import post_migrate


class AccountsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "accounts"

    def ready(self):
        post_migrate.connect(_run_ensure_admin, sender=self)


def _run_ensure_admin(**kwargs):
    import os

    if not os.getenv("ADMIN_BOOTSTRAP_PASSWORD") or not os.getenv("ADMIN_BOOTSTRAP_USERNAME"):
        return
    try:
        from django.core.management import call_command

        call_command("ensure_admin")
    except Exception:  # noqa: BLE001
        pass
