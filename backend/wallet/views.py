from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import SavingsGoal, Wallet
from .serializers import SavingsGoalSerializer, WalletSerializer


class WalletView(generics.RetrieveUpdateAPIView):
    serializer_class = WalletSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        wallet, _ = Wallet.objects.get_or_create(user=self.request.user)
        return wallet


class SavingsGoalListCreateView(generics.ListCreateAPIView):
    serializer_class = SavingsGoalSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return SavingsGoal.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class SavingsGoalDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = SavingsGoalSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return SavingsGoal.objects.filter(user=self.request.user)


class SavingRecommendationView(APIView):
    """AI-powered saving recommendation based on income/expense pattern."""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        from accounts.models import FinancialProfile
        profile, _ = FinancialProfile.objects.get_or_create(user=request.user)
        income = float(profile.monthly_income or 0)
        expenses = float(profile.monthly_expenses or 0)
        disposable = max(income - expenses, 0)

        if income == 0:
            tip = "Add your income and expenses to get a personalized saving plan."
            suggested = 0
        else:
            savings_ratio = disposable / income
            if savings_ratio >= 0.3:
                tip = "Great job! You're saving over 30% of your income — consider a recurring auto-transfer to a goal."
            elif savings_ratio >= 0.15:
                tip = "You're on a healthy savings track. Try increasing it by 5% by trimming discretionary spend."
            elif savings_ratio > 0:
                tip = "Your savings margin is thin. Review recurring expenses for one you could reduce this month."
            else:
                tip = "Expenses currently match or exceed income — prioritize building a small emergency buffer first."
            suggested = round(disposable * 0.5, 2)

        return Response({
            'disposable_income': disposable,
            'suggested_monthly_saving': suggested,
            'tip': tip,
        })
