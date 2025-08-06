import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import ChatBubble from "../ChatBubble/ChatBubble";

type Message = {
  id: string
  user: string
  message: string;
  timestamp: string
}


const Dashboard = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingUser, setTypingUser] = useState(null);

  const socket = io('http://localhost:3001'); // adjust if deployed
  
  const { data } = useQuery({
    queryKey: ['messages'],
    queryFn: () => fetch('http://localhost:3001/api/messages', {method: 'GET',  headers: {
      'Content-Type': 'application/json',
    }}).then(async res => {
      const data = await res.json();
      console.log(data)
      setMessages(data);
    })
  });

  useEffect(() => {
    if (data) setMessages(data);
  }, [data]);

  // useEffect(() => {
  //   socket.on('message', (msg) => {
  //     setMessages(prev => [...prev, msg]);
  //     setTypingUser(null);
  //   });

  //   socket.on('typing', (payload) => {
  //     setTypingUser(payload.user);
  //   });

  //   return () => socket.disconnect();
  // }, []);

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white p-4 border rounded shadow">
      <div className="flex-1 overflow-y-auto mb-4">
        {messages.map(msg => (
          <ChatBubble
            key={msg.id}
            user={msg.user}
            message={msg.message}
            isSelf={false}
          />
        ))}
      </div>
      <input
        className="border rounded p-2 w-full"
        placeholder="Type a message..."
        disabled
      />
    </div>
  );
};

export default Dashboard;