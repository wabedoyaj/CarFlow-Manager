from django.db import models

class Ciudad(models.Model):
    """
        Modelo que representa una ciudad disponible para viajes.

        Atributos:
        - nombre (str): nombre de la ciudad.
        - activo (bool): indica si la ciudad está habilitada.
    """

    nombre = models.CharField(max_length=100, unique=True)
    activo = models.BooleanField(default=True)

    def __str__(self):
        return self.nombre
