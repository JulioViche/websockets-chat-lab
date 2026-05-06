import { useState, useEffect } from 'react';
import Login from './components/organisms/Login';
import Chat from './components/organisms/Chat';
import useSocket from './hooks/useSocket';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const { setUsername, usernameError } = useSocket();

  useEffect(() => {
    if (usernameError && currentUser) {
      setCurrentUser(null);
    }
  }, [usernameError]);

  const handleLogin = (name) => {
    setUsername(name);
    setCurrentUser(name);
  };

  return (
    <>
      {!currentUser ? (
        <Login onLogin={handleLogin} error={usernameError} />
      ) : (
        <Chat username={currentUser} />
      )}
    </>
  );
}

export default App;
