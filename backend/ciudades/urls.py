from django.urls import path
from .views import CiudadListView

urlpatterns = [
    path('ciudades/', CiudadListView.as_view(), name='ciudades'),
]
