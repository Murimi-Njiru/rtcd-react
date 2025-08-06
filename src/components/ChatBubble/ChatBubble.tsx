type ChatBubbleProps = {
  message: string;
  user: string;
  isSelf?: boolean;
  timestamp?: string;
};

export default function ChatBubble({ message, user, isSelf = false, timestamp }: ChatBubbleProps) {
  return (
    <div className={`flex ${isSelf ? 'justify-end' : 'justify-start'} mb-2`}>
      <div className={`max-w-xs rounded-lg px-4 py-2 ${isSelf ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
        <div className="text-sm font-semibold">{user}</div>
        <div className="text-base">{message}</div>
        {timestamp && (
          <div className="text-xs text-right text-gray-400 mt-1">
            {timestamp}
          </div>
        )}
      </div>
    </div>
  );
}
