from django.urls import path
from .views import LoginView

urlpatterns = [
    # Endpoint para autenticación
    path('login/', LoginView.as_view(), name='login'),
]
