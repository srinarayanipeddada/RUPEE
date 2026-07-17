from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import FinancialProfile, Transaction

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'phone_number',
                  'is_small_business', 'business_name']

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        FinancialProfile.objects.create(user=user)
        return user


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'phone_number',
                  'is_small_business', 'business_name', 'date_of_birth']


class FinancialProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = FinancialProfile
        fields = ['monthly_income', 'monthly_expenses', 'monthly_savings',
                   'transaction_frequency', 'financial_stability_score', 'updated_at']


class TransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Transaction
        fields = ['id', 'transaction_type', 'category', 'amount',
                  'description', 'date', 'created_at']
        read_only_fields = ['id', 'created_at']
