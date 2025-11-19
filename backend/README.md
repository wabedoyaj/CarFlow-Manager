
# Prueba Técnica – Backend (Django + Django REST Framework)
### Proyecto: Proyects and Systems
### Autor: Wilson Alexis Bedoya Jajoy

## 🧩 Descripción del Proyecto
Este proyecto implementa un backend utilizando Django, Django REST Framework y JWT para autenticación.  
El sistema gestiona Carros, Ciudades y Viajes, e incorpora buenas prácticas de arquitectura, validaciones y el uso del ORM.

Incluye:
- API de autenticación con JWT  
- CRUD parcial de Carros  
- Registro y filtrado de Viajes  
- ORM nativo de Django  
- Datos iniciales (fixtures)  
- requirements.txt para instalación reproducible  

---

## 🛠️ Tecnologías utilizadas
| Componente | Tecnología |
|-----------|------------|
| Lenguaje | Python 3.14 |
| Framework Web | Django 5.2 |
| API REST | Django REST Framework |
| Autenticación | SimpleJWT |
| Base de datos | SQLite |
| Gestión de entorno | venv |
| Cliente de prueba | Postman |

---

## 📦 Estructura del Proyecto
```
backend/
│── authentication/ # Login y JWT
│── carros/         # Gestión de carros
│── ciudades/
│── viajes/         # Gestión de viajes + validaciones
│── fixtures/
│     └── initial_data.json  # Datos iniciales reproducibles
│── config/         # Configuración global de Django
│── db.sqlite3
│── manage.py
│── requirements.txt   # Dependencias del proyecto
```

---

## ⚙️ Instalación del Proyecto

### 1️⃣ Clonar el proyecto
```
git clone https://github.com/wabedoyaj/CarFlow-Manager.git
cd backend
```

### 2️⃣ Crear entorno virtual
Windows:
```
python -m venv .venv
.venv\Scripts\activate
```

Linux/Mac:
```
python3 -m venv .venv
source .venv/bin/activate
```

### 3️⃣ Instalar dependencias
```
pip install -r requirements.txt
```

### 4️⃣ Migraciones
```
python manage.py migrate
```

### 5️⃣ Crear superusuario
```
python manage.py createsuperuser
```

### 6️⃣ Cargar datos iniciales
```
python manage.py loaddata fixtures/initial_data.json
```

### 7️⃣ Ejecutar el servidor
```
python manage.py runserver
```

---

## 🔐 Autenticación (JWT)

### POST `/api/token/`
Request:
```json
{
  "username": "admin",
  "password": "1234"
}
```

Response:
```json
{
  "refresh": "<token>",
  "access": "<token>"
}
```

---

# 🚘 Endpoints del Sistema

## 🚘 Carros

### 📌 GET `/api/carros/`

Retorna todos los carros registrados.

### ✔ Ejemplo de respuesta:
```json
[
  {
    "id": 1,
    "placa": "AAA123",
    "color": "Rojo",
    "fecha_ingreso": "2025-11-18"
  }
]
```

---

### 📌 POST `/api/carros/`

Crea un nuevo carro.

### ✔ Validaciones aplicadas:
- `placa` → obligatoria  
- `color` → obligatorio  
- `fecha_ingreso` → obligatoria  
- `placa` debe ser única (validación ORM)  

### ✔ Ejemplo de request:
```json
{
  "placa": "ABC123",
  "color": "Rojo",
  "fecha_ingreso": "2025-11-18"
}
```

### ✔ Ejemplo de respuesta:
```json
{
  "id": 3,
  "placa": "ABC123",
  "color": "Rojo",
  "fecha_ingreso": "2025-11-18"
}
```

---

## 🌆 Ciudades

La gestión de ciudades se realiza desde **Django Admin**:

👉 http://127.0.0.1:8000/admin

### Campos:
- `nombre`
- `activo` (booleano)

---

## ✈️ Viajes

### 📌 POST `/api/viajes/`

Registra un viaje entre dos ciudades para un carro.

### ✔ Validaciones empresariales (DRF + reglas de negocio):

| Regla | Estado |
|-------|--------|
| Carro debe existir | ✅ |
| Ciudad origen debe existir | ✅ |
| Ciudad destino debe existir | ✅ |
| Tiempo debe ser mayor que 0 | ✅ |
| No se aceptan campos nulos | ✅ |
| Origen y destino no pueden ser iguales | 🔥 |
| Mensajes de error personalizados | 🔥 Nivel Senior |

### ✔ Ejemplo de request:
```json
{
  "carro": 1,
  "ciudad_origen": 1,
  "ciudad_destino": 2,
  "tiempo_horas": 5,
  "fecha": "2025-11-18"
}
```

### ✔ Ejemplo de respuesta:
```json
{
  "id": 1,
  "carro": 1,
  "ciudad_origen": 1,
  "ciudad_destino": 2,
  "tiempo_horas": 5,
  "fecha": "2025-11-18"
}
```

---

### 📌 GET `/api/viajes/filtro/?placa=AAA123`

### ✔ Lógica ORM utilizada:
```python
Viaje.objects.filter(carro__placa=placa)
```

### ✔ Ejemplo de respuesta:
```json
[
  {
    "id": 1,
    "carro": 1,
    "ciudad_origen": 2,
    "ciudad_destino": 3,
    "tiempo_horas": 5,
    "fecha": "2025-11-18"
  }
]
```

---

# 🧪 Validaciones importantes implementadas (ViajesSerializer)

✔ Validaciones personalizadas para campos FK  
✔ Control de cadenas vacías → convertidas a `null`  
✔ Validación global (`validate()`)  
✔ Mensajes de error claros y en lenguaje natural  
✔ Regla de negocio: origen ≠ destino  
✔ Validación numérica: tiempo > 0  


## 📚 Fixtures (Datos Iniciales)

Ubicación:
```
backend/fixtures/initial_data.json
```

Cargar:
```
python manage.py loaddata fixtures/initial_data.json
```

---

## 🧭 Buenas Prácticas Implementadas
✔ Separación en apps  
✔ Validaciones personalizadas  
✔ JWT  
✔ ORM optimizado  
✔ Código documentado  
✔ requirements.txt  
✔ Fixtures reproducibles  

---

