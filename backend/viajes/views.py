from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from .models import Viaje
from .serializers import ViajeSerializer
from carros.models import Carro

class ViajeCreateView(generics.ListCreateAPIView):
    """
        Vista para crear viajes (POST) y listar todos los viajes (GET).
        Protegida con JWT.
    """
    permission_classes = [IsAuthenticated]
    queryset = Viaje.objects.all()
    serializer_class = ViajeSerializer


class ViajePorCarroView(generics.ListAPIView):
    """
        Lista los viajes de un carro filtrando por su placa.

    """
    permission_classes = [IsAuthenticated]
    serializer_class = ViajeSerializer

    def get_queryset(self):
        placa = self.request.query_params.get("placa")
        if placa:
            return Viaje.objects.filter(carro__placa=placa)
        return Viaje.objects.all()

