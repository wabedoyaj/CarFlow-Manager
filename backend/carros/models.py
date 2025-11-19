from django.db import models
# Create your models here.



class Carro(models.Model):
    """
    Modelo que representa un carro registrado en el sistema.

    Atributos:
    - placa (str): Identificador único del carro.
    - color (str): Color del vehículo.
    - fecha_ingreso (date): Fecha en que el carro fue registrado.
    """

    placa = models.CharField(max_length=20, unique=True)
    color = models.CharField(max_length=50)
    fecha_ingreso = models.DateField()

    def __str__(self):
        return self.placa
