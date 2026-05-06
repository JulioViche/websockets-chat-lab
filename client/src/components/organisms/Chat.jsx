import { useState } from 'react';
import useSocket from '../../hooks/useSocket';
import Button from '../atoms/Button';
import Input from '../atoms/Input';
import Message from '../atoms/Message';
import Timestamp from '../atoms/Timestamp';
import Nickname from '../atoms/Nickname';

export default function Chat({ username }) {
  const { users, messages, sendMessage } = useSocket();
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(text.trim());
    setText('');
  };

  return (
    <div className="flex h-screen">
      <aside className="w-64 bg-gray-100 p-4">
        <h4 className="font-semibold mb-2">Usuarios</h4>
        <ul>
          {users.map((u) => (
            <li key={u} className="mb-1">
              <Nickname nickname={u} />
            </li>
          ))}
        </ul>
      </aside>
      <main className="flex-1 p-4 flex flex-col">
        <div className="flex-1 overflow-auto mb-4">
          {messages.map((m, i) =>
            m.system ? (
              <div key={i} className="text-center text-sm text-gray-500">
                {m.text}
              </div>
            ) : (
              <div key={i} className="mb-2">
                <div className="flex items-baseline gap-2">
                  <strong>{m.username === username ? 'Tú' : m.username}</strong>
                  <Timestamp time={m.timestamp} />
                </div>
                <Message text={m.message} />
              </div>
            )
          )}
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Escribe un mensaje..."
            type="text"
          />
          <Button type="submit" text="Enviar" />
        </form>
      </main>
    </div>
  );
}
