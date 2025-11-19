from django.shortcuts import render

# Create your views here.

from django.contrib.auth import authenticate
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

class LoginView(APIView):
    """
        Endpoint para autenticación de usuarios.

        Este endpoint recibe un `username` y `password` mediante una petición POST
        y valida las credenciales utilizando el sistema de autenticación interno de Django.

        Respuestas:
        - 200 OK: credenciales correctas.
        - 401 Unauthorized: credenciales inválidas.
    """
    def post(self, request):

        # Extraer datos enviados en la petición
        username = request.data.get("username")
        password = request.data.get("password")

        # Validar credenciales usando el sistema interno de Django
        user = authenticate(username=username, password=password)

        # Validar si existe el usuario o la contraseña es incorrecta
        if user is None:
            return Response({"error": "Credenciales inválidas"}, status=status.HTTP_401_UNAUTHORIZED)

        return Response({"message": "Login exitoso"}, status=status.HTTP_200_OK)
