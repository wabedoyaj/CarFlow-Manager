from django.urls import path
from .views import ViajeCreateView, ViajePorCarroView

urlpatterns = [
    path('viajes/', ViajeCreateView.as_view(), name='crear_viaje'),
    path('viajes/filtro/', ViajePorCarroView.as_view(), name='viajes_por_carro'),
]
