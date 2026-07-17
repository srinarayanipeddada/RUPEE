from rest_framework import serializers
from .models import CreditScoreRecord


class CreditScoreSerializer(serializers.ModelSerializer):
    class Meta:
        model = CreditScoreRecord
        fields = ['id', 'score', 'risk_level', 'is_loan_eligible',
                  'recommended_loan_amount', 'income_used', 'expenses_used',
                  'savings_used', 'transaction_frequency_used', 'stability_used',
                  'created_at']
        read_only_fields = fields
