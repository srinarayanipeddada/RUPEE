from rest_framework import serializers
from .models import SavingsGoal, Wallet


class SavingsGoalSerializer(serializers.ModelSerializer):
    progress_percent = serializers.ReadOnlyField()

    class Meta:
        model = SavingsGoal
        fields = ['id', 'title', 'target_amount', 'current_amount',
                  'target_date', 'progress_percent', 'created_at']
        read_only_fields = ['id', 'created_at']


class WalletSerializer(serializers.ModelSerializer):
    class Meta:
        model = Wallet
        fields = ['balance', 'monthly_savings', 'updated_at']
