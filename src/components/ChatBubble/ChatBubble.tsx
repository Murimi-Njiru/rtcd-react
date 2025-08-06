import type { FC } from "react";

type Props = {
  message: string;
  user: string;
  isSelf?: boolean;
  timestamp?: string;
};

const ChatBubble: FC<Props> = ({ message, user, isSelf = false, timestamp }) => {
  
  return (
    <div className={`flex ${isSelf ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className="block">
        <div className="flex items-end">
          <img className="w-8 h-8 rounded-full mr-1 cursor-pointer" title={user} src={"https://api.dicebear.com/8.x/initials/svg?seed=" + user} alt="user photo"/>
          <div className={`max-w-xs rounded-lg px-4 py-2 ${isSelf ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
            <div className="text-base">{message}</div>
          </div>
        </div>
        <div className="text-xs text-right mt-1">
          { new Date(timestamp ?? '').toLocaleDateString() }
        </div>

      </div>
    </div>
  );
}

export default ChatBubble;
