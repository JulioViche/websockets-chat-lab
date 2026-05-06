import { useEffect, useMemo, useState } from 'react';
import Login from './components/organisms/Login';
import Chat from './components/organisms/Chat';
import useSocket from './hooks/useSocket';
import Loader from './components/templates/Loader';
import ErrorTemplate from './components/templates/ErrorTemplate';
import Button from './components/atoms/Button';

function App() {
  const [view, setView] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [pendingUser, setPendingUser] = useState(null);
  const [roomError, setRoomError] = useState(null);
  const { setUsername, users, usernameError, connectionError, clearErrors } =
    useSocket();

  useEffect(() => {
    if (view !== 'loading' || !pendingUser) {
      return;
    }

    if (users.length > 0) {
      setCurrentUser(pendingUser);
      setRoomError(null);
      setPendingUser(null);
      setView('chat');
      return;
    }

    const timeout = setTimeout(() => {
      setRoomError('No se pudo entrar a la sala. Intenta nuevamente.');
      setCurrentUser(null);
      setPendingUser(null);
      setView('error');
    }, 8000);

    return () => clearTimeout(timeout);
  }, [view, pendingUser, users]);

  useEffect(() => {
    if (view !== 'loading') {
      return;
    }

    const errorMessage = usernameError || connectionError;
    if (errorMessage) {
      setRoomError(errorMessage);
      setCurrentUser(null);
      setPendingUser(null);
      setView('error');
    }
  }, [view, usernameError, connectionError]);

  const handleLogin = (name) => {
    clearErrors();
    setUsername(name);
    setPendingUser(name);
    setRoomError(null);
    setView('loading');
  };

  const handleBackHome = () => {
    clearErrors();
    setCurrentUser(null);
    setPendingUser(null);
    setRoomError(null);
    setView('login');
  };

  const errorTitle = useMemo(() => {
    if (usernameError) {
      return 'Nombre de usuario no disponible';
    }

    if (connectionError) {
      return 'Error de conexión';
    }

    return 'No se pudo entrar a la sala';
  }, [usernameError, connectionError]);

  return (
    <>
      {view === 'login' && (
        <Login onLogin={handleLogin} error={roomError || usernameError} />
      )}

      {view === 'loading' && (
        <Loader text={`Conectando a la sala como ${pendingUser}...`} />
      )}

      {view === 'chat' && currentUser && (
        <Chat username={currentUser} users={users} />
      )}

      {view === 'error' && (
        <ErrorTemplate
          title={errorTitle}
          subtitle={
            roomError || 'Intenta regresar al inicio y volver a entrar.'
          }
        >
          <Button
            type="button"
            text="Volver al inicio"
            onClick={handleBackHome}
            customClass="mt-2"
          />
        </ErrorTemplate>
      )}
    </>
  );
}

export default App;
