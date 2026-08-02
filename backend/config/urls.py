from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path
from rest_framework_simplejwt.views import TokenRefreshView

from accounts.jwt import EmailOrUsernameTokenView


def api_root(_request):
    frontend = getattr(settings, "FRONTEND_URL", "http://localhost:3000")
    return JsonResponse(
        {
            "service": "Nirmalyam Insurance API",
            "status": "ok",
            "message": "This is the Django backend. Open the Next.js website for the UI.",
            "website": frontend,
            "admin": "/admin/",
            "endpoints": {
                "auth_token": "/api/auth/token/",
                "claim_assistance": "/api/insurance/claim-assistance/",
                "leads": "/api/insurance/leads/",
            },
        }
    )


urlpatterns = [
    path("", api_root, name="api-root"),
    path("admin/", admin.site.urls),
    path("api/auth/token/", EmailOrUsernameTokenView.as_view(), name="token_obtain_pair"),
    path("api/auth/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("api/accounts/", include("accounts.urls")),
    path("api/insurance/", include("insurance.urls")),
    path("api/services/", include("services_app.urls")),
    path("api/content/", include("content.urls")),
]

# Serve uploaded media in production too (Render disk is ephemeral; DB file_data is preferred)
urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
