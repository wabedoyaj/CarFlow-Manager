from django.db import models
from carros.models import Carro
from ciudades.models import Ciudad

class Viaje(models.Model):
    """
        Modelo que representa un viaje realizado por un carro entre dos ciudades.

        Atributos:
        - carro: referencia al carro que realiza el viaje.
        - ciudad_origen: ciudad desde donde inicia el viaje.
        - ciudad_destino: ciudad donde termina el viaje.
        - tiempo_horas: duración del viaje en horas (debe ser > 0).
        - fecha: fecha del viaje.
    """

    carro = models.ForeignKey(Carro, on_delete=models.CASCADE)
    ciudad_origen = models.ForeignKey(Ciudad, related_name='origenes', on_delete=models.CASCADE)
    ciudad_destino = models.ForeignKey(Ciudad, related_name='destinos', on_delete=models.CASCADE)
    tiempo_horas = models.DecimalField(max_digits=5, decimal_places=2)
    fecha = models.DateField()

    def __str__(self):
        return f"Viaje de {self.carro.placa} de {self.ciudad_origen} a {self.ciudad_destino}"

