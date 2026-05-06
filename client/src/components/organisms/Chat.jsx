import useSocket from '../../hooks/useSocket';
import MessageBubble from '../molecules/MessageBubble';
import MessageForm from '../molecules/MessageForm';

export default function Chat({ username, users: propsUsers }) {
  const { users: socketUsers, messages, sendMessage } = useSocket();
  // Usar users de props si está disponible (del App), si no usar del socket
  const users = propsUsers !== undefined ? propsUsers : socketUsers;

  const handleSendMessage = ({ text }) => {
    sendMessage(text);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-gradient-to-b from-blue-600 to-blue-700 p-4 shadow-lg">
        <h4 className="font-semibold mb-4 text-white text-lg">
          Usuarios Conectados
        </h4>
        <ul className="space-y-2">
          {users.map((u) => (
            <li
              key={u}
              className="px-3 py-2 bg-blue-500 rounded-lg hover:bg-blue-400 transition-all duration-200 text-white shadow-md"
            >
              <span className="text-sm font-medium">{u}</span>
            </li>
          ))}
        </ul>
      </aside>
      <main className="flex-1 flex flex-col bg-white">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((m, i) =>
            m.system ? (
              <div key={i} className="text-center text-sm text-gray-500 my-3">
                <em>{m.text}</em>
              </div>
            ) : (
              <MessageBubble
                key={i}
                msg={{
                  isMine: m.username === username,
                  nickname: m.username,
                  content: m.message,
                  time: m.timestamp,
                }}
              />
            )
          )}
        </div>
        <MessageForm onSendMessage={handleSendMessage} />
      </main>
    </div>
  );
}
