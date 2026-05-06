import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

// singleton socket for the app
const socket = io('http://localhost:5000', { autoConnect: true });

export default function useSocket() {
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [usernameError, setUsernameError] = useState(null);

  useEffect(() => {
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

    socket.on('users_list', handleUsersList);
    socket.on('chat_message', handleChatMessage);
    socket.on('user_joined', handleUserJoined);
    socket.on('user_left', handleUserLeft);
    socket.on('username_error', handleUsernameError);

    return () => {
      socket.off('users_list', handleUsersList);
      socket.off('chat_message', handleChatMessage);
      socket.off('user_joined', handleUserJoined);
      socket.off('user_left', handleUserLeft);
      socket.off('username_error', handleUsernameError);
    };
  }, []);

  const setUsername = (username) => {
    setUsernameError(null);
    socket.emit('set_username', { username });
  };

  const sendMessage = (message) => {
    const payload = { message, timestamp: new Date().toISOString() };
    socket.emit('chat_message', payload);
    // optimistic append (server will broadcast back to all clients)
    setMessages((m) => [
      ...m,
      {
        username: 'Tú',
        message: payload.message,
        timestamp: payload.timestamp,
      },
    ]);
  };

  return { socket, users, messages, setUsername, sendMessage, usernameError };
}
