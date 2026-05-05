from flask import Flask, render_template, request
from flask_socketio import SocketIO, emit, send
from flask_cors import CORS
from datetime import datetime

# Inicializar la aplicación Flask
app = Flask(__name__)
app.config['SECRET_KEY'] = 'passwd'
CORS(app)  # Habilitar CORS para permitir solicitudes desde el cliente

socketio = SocketIO(app, cors_allowed_origins='*')  # Habilitar CORS para SocketIO
usuarios_conectados = {}

@app.route('/')
def index():
    return '<h1>Bienvenido al Chat</h1>'

@socketio.on('connect')
def handle_connect():
    print(f'Usuario conectado: {request.sid}')

@socketio.on('set_username')
def handle_set_username(data):
    username = data.get('username', 'Anónimo')

    if username in usuarios_conectados.values():
        emit('username_error', {'error': 'El nombre de usuario ya está en uso.'})
        return

    usuarios_conectados[request.sid] = username
    emit('user_joined', {'username': username}, broadcast=True, include_self=False)
    emit('users_list', {'users': list(usuarios_conectados.values())}, broadcast=True)

@socketio.on('chat_message')
def handle_chat_message(data):
    username = usuarios_conectados.get(request.sid, 'Anónimo')
    message = data.get('message', '')
    timestamp = data.get('timestamp', '')  # Asegúrate de que el cliente envíe la fecha y hora en el formato correcto
    emit('chat_message',
        {
            'username': username,
            'message': message,
            'timestamp': timestamp
        },
        broadcast=True)

@socketio.on('disconnect')
def handle_disconnect():
    username = usuarios_conectados.pop(request.sid, 'Anónimo')
    emit('user_left', {'username': username}, broadcast=True)
    emit('user_left', {'usuarios_conectados': list(usuarios_conectados)}, broadcast=True)
    print(f'Usuario desconectado: {request.sid}')

if __name__ == '__main__':
    socketio.run(app, host='0.0.0.0', port=5000, debug=True)