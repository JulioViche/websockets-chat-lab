# Laboratorio 2 - Aplicaciones Distribuidas

Este repositorio contiene el código fuente y recursos para el Laboratorio 2 de la materia **Aplicaciones Distribuidas**.

## Estructura del repositorio

- **client/**: Aplicación web principal desarrollada con React y Vite. Incluye componentes, hooks y archivos de configuración.
- **client1/**: Cliente alternativo en JavaScript puro para pruebas de conexión y comunicación con el servidor.
- **server/**: Servidor backend implementado en Python. Incluye el archivo principal `server.py` y las dependencias en `requirements.txt`.

## Descripción general

El objetivo del laboratorio es implementar un sistema de chat distribuido donde múltiples clientes pueden conectarse y comunicarse a través de un servidor central. El proyecto está dividido en tres partes principales:

- **Frontend (client/):** Interfaz gráfica moderna para el usuario, construida con React. Permite enviar y recibir mensajes en tiempo real.
- **Cliente alternativo (client1/):** Cliente simple para pruebas, útil para depuración y validación del protocolo de comunicación.
- **Backend (server/):** Servidor encargado de gestionar las conexiones de los clientes, el envío y recepción de mensajes, y la lógica principal del chat.

## Cómo ejecutar el proyecto

### 1. Instalar dependencias

#### Frontend (client/)
```bash
cd client
npm install
```

#### Cliente alternativo (client1/)
No requiere instalación de dependencias adicionales.

#### Backend (server/)
```bash
cd server
pip install -r requirements.txt
```

### 2. Ejecutar el servidor
```bash
cd server
python server.py
```

### 3. Ejecutar el frontend
```bash
cd client
npm run dev
```

### 4. Ejecutar el cliente alternativo
```bash
cd client1
node client.js
```

## Autores
- Julio Viche

## Licencia
Este proyecto es solo para fines educativos.