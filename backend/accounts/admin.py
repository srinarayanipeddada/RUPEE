from django.contrib import admin
from .models import User, FinancialProfile, Transaction

admin.site.register(User)
admin.site.register(FinancialProfile)
admin.site.register(Transaction)
