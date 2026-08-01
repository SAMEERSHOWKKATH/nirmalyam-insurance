from django.conf import settings
from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path
from rest_framework_simplejwt.views import TokenRefreshView

from accounts.jwt import EmailOrUsernameTokenView


def api_root(_request):
    """Friendly landing page for the API server (not the marketing site)."""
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
                "google_login": "/api/accounts/google/",
                "register": "/api/accounts/register/",
                "me": "/api/accounts/me/",
                "leads": "/api/insurance/leads/",
                "policies": "/api/insurance/policies/",
                "claims": "/api/insurance/claims/",
                "blogs": "/api/content/blogs/",
                "faqs": "/api/content/faqs/",
                "testimonials": "/api/content/testimonials/",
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
