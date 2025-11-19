from rest_framework import serializers
from .models import Viaje
from carros.models import Carro
from ciudades.models import Ciudad


class ViajeSerializer(serializers.ModelSerializer):
    """
        Serializer para la entidad Viaje.

        Este serializer controla:
        - Normalización de valores vacíos enviados desde el frontend.
        - Validaciones personalizadas para carros y ciudades (ForeignKey).
        - Mensajes de error consistentes para cumplir reglas de negocio.
        - Validaciones de tipo y reglas para el campo `tiempo_horas`.

        Se opta por sobrescribir los campos FK para:
        - Desactivar validaciones internas de DRF que generan mensajes en inglés.
        - Permitir una gestión manual de errores más clara y orientada al usuario final.
    """

    # Sobrescribir los campos FK
    carro = serializers.PrimaryKeyRelatedField(
        queryset=Carro.objects.all(),
        allow_null=True,
        required=False,
        error_messages={
            "invalid": "El carro seleccionado no es válido.",
            "does_not_exist": "El carro seleccionado no existe.",
            "null": "El campo carro es obligatorio."
        }
    )

    ciudad_origen = serializers.PrimaryKeyRelatedField(
        queryset=Ciudad.objects.all(),
        allow_null=True,
        required=False,
        error_messages={
            "invalid": "La ciudad de origen no es válida.",
            "does_not_exist": "La ciudad de origen no existe.",
            "null": "La ciudad de origen es obligatoria."
        }
    )

    ciudad_destino = serializers.PrimaryKeyRelatedField(
        queryset=Ciudad.objects.all(),
        allow_null=True,
        required=False,
        error_messages={
            "invalid": "La ciudad de destino no es válida.",
            "does_not_exist": "La ciudad de destino no existe.",
            "null": "La ciudad de destino es obligatoria."
        }
    )

    tiempo_horas = serializers.DecimalField(
        max_digits=5,
        decimal_places=2,
        required=True,
        allow_null=True,
        error_messages={
            "invalid": "El tiempo de viaje debe ser un número válido.",
            "null": "El tiempo de viaje es obligatorio."
        }
    )

    class Meta:
        model = Viaje
        fields = '__all__'

    """
            Normaliza los valores recibidos desde el frontend.

            Algunos clientes (React, formularios HTML, Postman)
            envían campos vacíos ("") en vez de null. Para garantizar
            una validación consistente, se convierten a None, permitiendo
            que pasen a las validaciones personalizadas.

            Campos normalizados:
            - carro
            - ciudad_origen
            - ciudad_destino
    """
    def to_internal_value(self, data):
        for field in ["carro", "ciudad_origen", "ciudad_destino"]:
            if field in data and data[field] == "":
                data[field] = None
        return super().to_internal_value(data)

    # -----------------------------
    # Validación conjunta del objeto
    # -----------------------------
    def validate(self, attrs):
        """
                Validación personalizada para los campos relacionales.

                Reglas aplicadas:
                - `carro` no puede ser None.
                - `ciudad_origen` no puede ser None.
                - `ciudad_destino` no puede ser None.

                Esta validación se aplica después de la conversión a tipos nativos,
                permitiendo mensajes claros en español que reemplazan los mensajes
                automáticos de DRF.
        """
        errors = {}

        if attrs.get("carro") is None:
            errors["carro"] = ["El campo carro es obligatorio."]

        if attrs.get("ciudad_origen") is None:
            errors["ciudad_origen"] = ["La ciudad de origen es obligatoria."]

        if attrs.get("ciudad_destino") is None:
            errors["ciudad_destino"] = ["La ciudad de destino es obligatoria."]

        if attrs.get("ciudad_origen") and attrs.get("ciudad_destino"):
            if attrs["ciudad_origen"].id == attrs["ciudad_destino"].id:
                errors["ciudades"] = ["La ciudad de origen y destino no pueden ser iguales."]

        if errors:
            raise serializers.ValidationError(errors)

        return attrs

    # -----------------------------
    # Validación individual del campo tiempo_horas
    # -----------------------------

    def validate_tiempo_horas(self, value):
        """
                Valida el campo `tiempo_horas` según las reglas del negocio.

                Reglas aplicadas:
                - El valor no puede ser nulo.
                - El valor debe ser estrictamente mayor a cero.

                Parámetros:
                    value (int | None): Valor recibido del cliente.

                Levanta:
                    serializers.ValidationError: Si el valor es nulo o menor o igual a cero.
        """
        if value is None:
            raise serializers.ValidationError("El tiempo de viaje es obligatorio.")
        if value <= 0:
            raise serializers.ValidationError("El tiempo de viaje debe ser mayor que 0.")
        return value
