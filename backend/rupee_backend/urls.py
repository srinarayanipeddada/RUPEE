from django.contrib import admin
from django.urls import path, include, re_path
from rest_framework_simplejwt.views import TokenRefreshView
from django.views.generic import TemplateView
from django.views.static import serve
from django.conf import settings

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('accounts.urls')),
    path('api/credit/', include('creditscore.urls')),
    path('api/wallet/', include('wallet.urls')),
    path('api/analytics/', include('analytics.urls')),
    path('api/assistant/', include('assistant.urls')),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    
    # Serve React public assets at root level
    re_path(r'^(?P<path>(?:favicon\.ico|manifest\.json|logo\d+\.png|robots\.txt))$', serve, {'document_root': settings.FRONTEND_BUILD_DIR}),
    
    # Catch-all to serve React frontend SPA
    re_path(r'^.*$', TemplateView.as_view(template_name='index.html'), name='frontend'),
]

