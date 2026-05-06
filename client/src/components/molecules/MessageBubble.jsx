import Nickname from '../atoms/Nickname';
import Message from '../atoms/Message';
import Timestamp from '../atoms/Timestamp';

const formatTime = (isoString) => {
  if (!isoString) return '';
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString('es-AR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return isoString;
  }
};

const MessageBubble = ({ msg }) => {
  const { isMine, nickname, content, time } = msg;
  const formattedTime = formatTime(time);

  return (
    <div className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
      {!isMine && <Nickname nickname={nickname} />}

      <div
        className={`max-w-[75%] px-4 py-2 rounded-2xl shadow-sm ${
          isMine
            ? 'bg-blue-600 text-white rounded-br-none'
            : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
        }`}
      >
        {/* Texto del mensaje */}
        {content && <Message text={content} />}
      </div>

      <Timestamp time={formattedTime} />
    </div>
  );
};

export default MessageBubble;
