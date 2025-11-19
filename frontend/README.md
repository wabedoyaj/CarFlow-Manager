# Frontend - Prueba Técnica Projects & Systems

Este proyecto es el **frontend** de la prueba técnica para *Projects & Systems*. Desarrollado con **React.js**, se conecta a un backend construido en **Django** a través de una API REST. Su propósito es gestionar el registro, visualización y búsqueda de **carros** y **viajes**.

## 🌐 URL de desarrollo

- [http://localhost:3000](http://localhost:3000)

## 🚀 Tecnologías utilizadas

- **React**: 19.2.0
- **Node.js**: 22.17.0
- **npm**: 10.9.2
- **Material UI (MUI)**: para componentes y diseño visual
- **Date-fns**: manejo de fechas
- **@mui/x-date-pickers**: date pickers
- **React Router DOM**: navegación entre rutas protegidas
- **JWT (JSON Web Token)**: autenticación
- **Backend API**: Django REST Framework

## 📦 Dependencias principales

```bash
"date-fns": "^4.1.0"
"react-hot-toast": "^2.6.0"
"@mui/material": "^5.x"
"@mui/x-date-pickers": "^6.x"
"react-router-dom": "^6.x"
```

## 📁 Estructura del proyecto

```
frontend-app/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/         # Header, Sidebar, MainContent
│   │   ├── carros/         # Formulario y lista de carros
│   │   ├── login/          # Formulario login
│   │   └── viajes/         # Formulario, lista y búsqueda de viajes
│   │
│   ├── pages/
│   │   └── LoginPage.jsx   # Página de inicio de sesión
│   ├── services/           # Lógica para consumir la API REST
│   └── App.jsx             # Configuración de rutas
├── package.json
└── README.md
```

## ⚙️ Requisitos Previos

- Node.js `v22.17.0` o superior
- npm `v10.9.2` o superior
- Tener el backend corriendo en `http://127.0.0.1:8000`

## 🛠️ Instalación y ejecución

```bash
# Clona el repositorio
git clone https://github.com/wabedoyaj/CarFlow-Manager.git

# Entra al directorio del frontend
cd frontend-app

# Instala las dependencias
npm install

# Inicia el servidor de desarrollo
npm start
```

Abre el navegador en [http://localhost:3000](http://localhost:3000)

## 🔐 Autenticación

La aplicación utiliza JWT para proteger las rutas. Es necesario iniciar sesión para acceder al Dashboard, donde se gestionan:

- Registro y listado de **carros**
- Registro, listado y búsqueda de **viajes**

## 📝 Notas adicionales

- Adaptado para pantallas pequeñas: diseño responsive (sidebar oculto con hamburguesa)
- Se emplea MUI para una UI moderna y profesional
- Las validaciones del backend aseguran datos consistentes y seguros

---

### Autor: 
                Wilson Alexis Bedoya Jajoy