from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """Custom user model for RUPEE platform."""
    phone_number = models.CharField(max_length=15, blank=True, null=True)
    is_small_business = models.BooleanField(default=False)
    business_name = models.CharField(max_length=150, blank=True, null=True)
    date_of_birth = models.DateField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.username


class FinancialProfile(models.Model):
    """Core financial data used to compute the alternative credit score."""
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='financial_profile')
    monthly_income = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    monthly_expenses = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    monthly_savings = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    transaction_frequency = models.PositiveIntegerField(default=0, help_text="Number of transactions per month")
    financial_stability_score = models.FloatField(default=0.0, help_text="0-1 stability index derived from income variance")
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"FinancialProfile({self.user.username})"


class Transaction(models.Model):
    """Verified financial transaction records used for analysis."""
    TRANSACTION_TYPES = (
        ('income', 'Income'),
        ('expense', 'Expense'),
        ('savings', 'Savings'),
    )
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='transactions')
    transaction_type = models.CharField(max_length=10, choices=TRANSACTION_TYPES)
    category = models.CharField(max_length=100, blank=True)
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    description = models.CharField(max_length=255, blank=True)
    date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-date']

    def __str__(self):
        return f"{self.transaction_type} - {self.amount} ({self.user.username})"
