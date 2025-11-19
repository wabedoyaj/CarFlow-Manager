from rest_framework import serializers
from .models import Carro


class CarroSerializer(serializers.ModelSerializer):
    """
        Serializer para el modelo Carro.
        Responsable de validar datos y transformar entre JSON y objeto Django.
    """

    class Meta:
        model = Carro
        fields = '__all__'
