from rest_framework import generics
from .models import Ciudad
from .serializers import CiudadSerializer


class CiudadListView(generics.ListAPIView):
    """
        Permite consultar la lista de ciudades disponibles.
    """
    queryset = Ciudad.objects.filter(activo=True)
    serializer_class = CiudadSerializer

