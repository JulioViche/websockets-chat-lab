import { useState } from 'react';
import FormField from '../molecules/FormField';
import Button from '../atoms/Button';
import FormTemplate from '../templates/FormTemplate';
import Error from '../atoms/Error';

export default function Login({ onLogin, error }) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      onLogin(username);
    }
  };

  return (
    <FormTemplate
      title="Websockets Chat"
      subtitle="Ingresa tu nombre de usuario para comenzar"
    >
      {error && <Error message={error} />}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormField
          label="Usuario"
          type="text"
          placeholder="Ingresa tu nombre de usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <Button type="submit" text="Entrar" customClass="w-full" />
      </form>
    </FormTemplate>
  );
}
