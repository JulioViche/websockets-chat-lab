import { useState } from 'react';
import FormField from '../molecules/FormField';
import Button from '../atoms/Button';
import FormTemplate from '../templates/FormTemplate';
import Error from '../atoms/Error';

export default function Login({ onLogin, error }) {
  const [username, setUsername] = useState('');
  const [localError, setLocalError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) {
      setLocalError('El nombre de usuario no puede estar vacío.');
      return;
    }
    setLocalError(null);
    onLogin(username);
  };

  return (
    <FormTemplate
      title="Websockets Chat"
      subtitle="Ingresa tu nombre de usuario para comenzar"
    >
      {localError && <Error message={localError} />}
      {error && <Error message={error} />}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormField
          label="Usuario"
          type="text"
          placeholder="Ingresa tu nombre de usuario"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            if (localError) setLocalError(null);
          }}
        />
        <Button type="submit" text="Entrar" customClass="w-full" />
      </form>
    </FormTemplate>
  );
}
