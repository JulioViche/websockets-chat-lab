import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

// singleton socket for the app
const socket = io('http://localhost:5000', { autoConnect: true });

export default function useSocket() {
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [usernameError, setUsernameError] = useState(null);
  const [connectionError, setConnectionError] = useState(null);
  const [isConnected, setIsConnected] = useState(socket.connected);

  useEffect(() => {
    const handleConnect = () => {
      setIsConnected(true);
      setConnectionError(null);
    };
    const handleDisconnect = () => setIsConnected(false);
    const handleConnectError = () => {
      setIsConnected(false);
      setConnectionError('No se pudo conectar con el servidor o la sala.');
    };
    const handleUsersList = ({ users }) => setUsers(users || []);
    const handleChatMessage = (msg) => setMessages((m) => [...m, msg]);
    const handleUserJoined = ({ username }) =>
      setMessages((m) => [
        ...m,
        { system: true, text: `${username} se ha unido.` },
      ]);
    const handleUserLeft = ({ username }) =>
      setMessages((m) => [
        ...m,
        { system: true, text: `${username} se ha ido.` },
      ]);
    const handleUsernameError = ({ error }) => setUsernameError(error);

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('connect_error', handleConnectError);
    socket.on('users_list', handleUsersList);
    socket.on('chat_message', handleChatMessage);
    socket.on('user_joined', handleUserJoined);
    socket.on('user_left', handleUserLeft);
    socket.on('username_error', handleUsernameError);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('connect_error', handleConnectError);
      socket.off('users_list', handleUsersList);
      socket.off('chat_message', handleChatMessage);
      socket.off('user_joined', handleUserJoined);
      socket.off('user_left', handleUserLeft);
      socket.off('username_error', handleUsernameError);
    };
  }, []);

  const setUsername = (username) => {
    setUsernameError(null);
    setConnectionError(null);
    socket.emit('set_username', { username });
  };

  const clearErrors = () => {
    setUsernameError(null);
    setConnectionError(null);
  };

  const sendMessage = (message) => {
    const payload = { message, timestamp: new Date().toISOString() };
    socket.emit('chat_message', payload);
    // Do not append optimistically here to avoid duplicates — rely on server broadcast
  };

  return {
    socket,
    users,
    messages,
    setUsername,
    sendMessage,
    usernameError,
    connectionError,
    isConnected,
    clearErrors,
  };
}
