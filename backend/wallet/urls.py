from django.urls import path
from .views import (WalletView, SavingsGoalListCreateView,
                     SavingsGoalDetailView, SavingRecommendationView)

urlpatterns = [
    path('', WalletView.as_view(), name='wallet'),
    path('goals/', SavingsGoalListCreateView.as_view(), name='savings-goals'),
    path('goals/<int:pk>/', SavingsGoalDetailView.as_view(), name='savings-goal-detail'),
    path('recommendation/', SavingRecommendationView.as_view(), name='saving-recommendation'),
]
