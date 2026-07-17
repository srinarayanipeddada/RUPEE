from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView
from .views import (RegisterView, LoginView, MeView,
                     FinancialProfileView, TransactionListCreateView)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('me/', MeView.as_view(), name='me'),
    path('profile/', FinancialProfileView.as_view(), name='financial-profile'),
    path('transactions/', TransactionListCreateView.as_view(), name='transactions'),
]
