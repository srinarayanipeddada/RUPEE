from rest_framework import permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Sum
from django.db.models.functions import TruncMonth

from accounts.models import Transaction
from creditscore.models import CreditScoreRecord


class DashboardAnalyticsView(APIView):
    """Aggregated data for the Financial Analytics Dashboard charts."""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user

        income_by_month = (
            Transaction.objects.filter(user=user, transaction_type='income')
            .annotate(month=TruncMonth('date'))
            .values('month')
            .annotate(total=Sum('amount'))
            .order_by('month')
        )
        expenses_by_month = (
            Transaction.objects.filter(user=user, transaction_type='expense')
            .annotate(month=TruncMonth('date'))
            .values('month')
            .annotate(total=Sum('amount'))
            .order_by('month')
        )
        savings_by_month = (
            Transaction.objects.filter(user=user, transaction_type='savings')
            .annotate(month=TruncMonth('date'))
            .values('month')
            .annotate(total=Sum('amount'))
            .order_by('month')
        )

        credit_history = list(
            CreditScoreRecord.objects.filter(user=user)
            .order_by('created_at')
            .values('score', 'created_at', 'risk_level')
        )

        def serialize(qs):
            return [{'month': row['month'].strftime('%Y-%m'), 'total': float(row['total'])} for row in qs]

        return Response({
            'income_trend': serialize(income_by_month),
            'expenses_trend': serialize(expenses_by_month),
            'savings_trend': serialize(savings_by_month),
            'credit_score_history': [
                {
                    'date': row['created_at'].strftime('%Y-%m-%d'),
                    'score': row['score'],
                    'risk_level': row['risk_level'],
                } for row in credit_history
            ],
        })
