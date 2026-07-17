from django.db import models
from django.conf import settings


class CreditScoreRecord(models.Model):
    RISK_LEVELS = (
        ('low', 'Low Risk'),
        ('medium', 'Medium Risk'),
        ('high', 'High Risk'),
    )
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='credit_scores')
    score = models.PositiveIntegerField()
    risk_level = models.CharField(max_length=10, choices=RISK_LEVELS)
    is_loan_eligible = models.BooleanField(default=False)
    recommended_loan_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    income_used = models.DecimalField(max_digits=12, decimal_places=2)
    expenses_used = models.DecimalField(max_digits=12, decimal_places=2)
    savings_used = models.DecimalField(max_digits=12, decimal_places=2)
    transaction_frequency_used = models.PositiveIntegerField()
    stability_used = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.user.username}: {self.score} ({self.risk_level})"
