from django.urls import path
from .views import GenerateCreditScoreView, CreditScoreHistoryView, LatestCreditScoreView

urlpatterns = [
    path('generate/', GenerateCreditScoreView.as_view(), name='generate-credit-score'),
    path('history/', CreditScoreHistoryView.as_view(), name='credit-score-history'),
    path('latest/', LatestCreditScoreView.as_view(), name='credit-score-latest'),
]
