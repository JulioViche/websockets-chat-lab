# Servidor de Chat — Configuración y uso

Este documento explica cómo crear el entorno, instalar dependencias y ejecutar el servidor de chat basado en Flask + Flask-SocketIO.

**Requisitos**
- Python 3.8+ instalado en el sistema.
- Node.js (opcional, para ejecutar el cliente CLI `client.js`).

**Archivos importantes**
- Configuración de dependencias: [server/requirements.txt](server/requirements.txt)
- Código del servidor: [server/server.py](server/server.py)
- Cliente de ejemplo (Node.js): [client.js](client.js)

**1. Trabajar dentro de la carpeta `server`**

Todas las acciones que siguen deben ejecutarse desde el directorio `server`.
En la raíz del proyecto ejecuta:

```bat
cd server
```

Ahora realiza los pasos de configuración desde dentro de `server`.

**2. Crear y activar el entorno virtual (Windows - CMD)**
```bat
python -m venv venv
venv\Scripts\activate
```
PowerShell:
```powershell
python -m venv venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force
.\venv\Scripts\Activate.ps1
```
WSL / macOS / Linux:
```bash
python3 -m venv venv
source venv/bin/activate
```

**3. Instalar dependencias**
Con el entorno virtual activado y estando en la carpeta `server`, instala:
```bat
pip install -r requirements.txt
```
Si prefieres invocar el `pip` del venv sin activarlo:
```bat
venv\Scripts\python -m pip install -r requirements.txt
```

**3. Ejecutar el servidor**
Verifica que `server/server.py` contiene al final el bloque:
```python
if __name__ == '__main__':
    socketio.run(app, host='0.0.0.0', port=5000, debug=True)
```
Entonces, desde la carpeta `server`, ejecuta:
```bat
python server.py
```
Por defecto el servidor quedará escuchando en `http://localhost:5000`.

**4. Probar con el cliente CLI (opcional)**
En otra terminal (puede ser Node.js), desde la raíz del proyecto:
```bash
node client.js
```
Sigue las instrucciones del cliente para introducir tu nombre y enviar mensajes.

**5. Eventos Socket.IO (resumen)**
- `set_username`: cliente -> servidor, registra nombre de usuario.
- `users_list`: servidor -> clientes, lista actualizada de usuarios.
- `chat_message`: cliente -> servidor y servidor -> clientes, objeto con `username`, `message`, `timestamp`.
- `user_joined`, `user_left`: notificaciones de conexión/desconexión.

**6. Problemas comunes y soluciones**
- Error activando el venv en PowerShell: ejecutar `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` antes de `Activate.ps1`.
- `ModuleNotFoundError` o paquetes faltantes: asegurarse de instalar con `pip install -r server\requirements.txt` dentro del venv activo.
- Puerto en uso: cambiar `port` en `socketio.run(...)` o terminar el proceso que usa el puerto 5000.

**7. Recomendaciones**
- Para reproducibilidad en entornos compartidos, fija versiones en `server/requirements.txt` (ej.: `Flask==2.3.2`).
- En despliegue, usar un servidor WSGI/ASGI o contenedor y configurar CORS/seguridad según sea necesario.

Si quieres, puedo añadir versiones fijas en `server/requirements.txt` y/o actualizar `server/server.py` para leer variables de entorno (HOST, PORT, DEBUG).