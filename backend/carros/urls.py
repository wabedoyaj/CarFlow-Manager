from django.urls import path
from .views import CarroListCreateView

urlpatterns = [
    path('carros/', CarroListCreateView.as_view(), name="carros"),
]
