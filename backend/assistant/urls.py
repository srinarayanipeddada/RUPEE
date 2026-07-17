from django.urls import path
from .views import NLPAssistantView

urlpatterns = [
    path('chat/', NLPAssistantView.as_view(), name='assistant-chat'),
]
