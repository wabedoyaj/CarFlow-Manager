from rest_framework import generics
from .models import Carro
from .serializers import CarroSerializer
from rest_framework.permissions import IsAuthenticated


class CarroListCreateView(generics.ListCreateAPIView):
    """
        Vista para listar (GET) y crear (POST) carros.
    """
    permission_classes = [IsAuthenticated]
    queryset = Carro.objects.all()
    serializer_class = CarroSerializer
