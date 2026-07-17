from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.models import FinancialProfile
from creditscore.models import CreditScoreRecord
from .nlp_engine import generate_response


class NLPAssistantView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        message = request.data.get('message', '').strip()
        if not message:
            return Response({'detail': 'message is required'}, status=400)

        profile, _ = FinancialProfile.objects.get_or_create(user=request.user)
        latest_score = CreditScoreRecord.objects.filter(user=request.user).first()

        income = float(profile.monthly_income or 0)
        expenses = float(profile.monthly_expenses or 0)

        context = {
            'monthly_income': income,
            'monthly_expenses': expenses,
            'monthly_savings': float(profile.monthly_savings or 0),
            'income_expense_ratio': (income / expenses) if expenses else None,
            'savings_rate': (float(profile.monthly_savings or 0) / income) if income else None,
        }

        if latest_score:
            context.update({
                'latest_score': latest_score.score,
                'band_label': latest_score.risk_level,
                'is_loan_eligible': latest_score.is_loan_eligible,
                'recommended_loan_amount': float(latest_score.recommended_loan_amount),
            })

        result = generate_response(message, context)
        return Response(result)
