from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.models import FinancialProfile
from .models import CreditScoreRecord
from .serializers import CreditScoreSerializer
from .scoring_engine import compute_credit_score, score_band_label


class GenerateCreditScoreView(APIView):
    """Computes a fresh score from the user's current financial profile and stores it."""
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        profile, _ = FinancialProfile.objects.get_or_create(user=request.user)

        result = compute_credit_score(
            income=profile.monthly_income,
            expenses=profile.monthly_expenses,
            savings=profile.monthly_savings,
            transaction_frequency=profile.transaction_frequency,
            stability_score=profile.financial_stability_score,
        )

        record = CreditScoreRecord.objects.create(
            user=request.user,
            score=result.score,
            risk_level=result.risk_level,
            is_loan_eligible=result.is_loan_eligible,
            recommended_loan_amount=result.recommended_loan_amount,
            income_used=profile.monthly_income,
            expenses_used=profile.monthly_expenses,
            savings_used=profile.monthly_savings,
            transaction_frequency_used=profile.transaction_frequency,
            stability_used=profile.financial_stability_score,
        )

        data = CreditScoreSerializer(record).data
        data['band_label'] = score_band_label(result.score)
        return Response(data)


class CreditScoreHistoryView(generics.ListAPIView):
    serializer_class = CreditScoreSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return CreditScoreRecord.objects.filter(user=self.request.user)


class LatestCreditScoreView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        record = CreditScoreRecord.objects.filter(user=request.user).first()
        if not record:
            return Response({'detail': 'No credit score generated yet.'}, status=404)
        data = CreditScoreSerializer(record).data
        data['band_label'] = score_band_label(record.score)
        return Response(data)
