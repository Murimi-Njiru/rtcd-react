import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import ChatBubble from "../ChatBubble/ChatBubble";
import { IoIosSend } from "react-icons/io";
import { Button, TextInput } from "flowbite-react";
import RegisterModal from "../RegisterModal/RegisterModal";

type Message = {
  id: string
  user: string
  message: string;
  timestamp: string
}

const backendHost = import.meta.env.VITE_BACKEND_HOST;


const Dashboard = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState<string>('');
  const [typingUser, setTypingUser] = useState(null);
  const [name, setName] = useState<string>('');
  const socketRef = useRef<Socket | null>(null);
  
  const { data } = useQuery({
    queryKey: ['messages'],
    queryFn: () => fetch(backendHost + '/api/messages', {method: 'GET',  headers: {
      'Content-Type': 'application/json',
    }}).then(async res => {
      const data = await res.json();
      setMessages(data);
      return data;
    })
  });

  const onSendMessageHandler = () => {
    const body: Message = {
      id: Date.now() + "",
      user: name,
      message: text,
      timestamp: new Date().toISOString()
    };
    socketRef?.current?.emit("message", body);
    setText("");
  }

  useEffect(() => {
    if (text.trim()) {
      socketRef.current?.emit("typing", { user: name });
    }
  }, [text]);


  useEffect(() => {
    socketRef.current = io(backendHost, {
      path: '/ws/chat'
    });
    socketRef.current.on('message', (msg) => {
      setMessages(prev => [...prev, msg]);
      setTypingUser(null);
    });

    socketRef.current.on('typing', (payload) => {
      setTypingUser(payload.user);
    });

    return () => {
      socketRef?.current?.disconnect()
    }
  }, []);

  return (
    <div className="flex flex-col h-screen w-full p-4 border rounded shadow">
      <div className="flex w-full flex-col overflow-y-auto mb-4">
        {messages.map(msg => (
          <ChatBubble
            key={msg.id}
            user={msg.user}
            message={msg.message}
            timestamp={msg.timestamp}
            isSelf={msg.user === name}
          />
        ))}
      </div>
      {
        (typingUser && (typingUser !== localStorage.getItem("username"))) && <h4 className="italic text-xl">{typingUser} is typing...</h4>
      }
      <div className="flex">
        <TextInput
          className="w-fit"
          placeholder="Type a message..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <Button onClick={() =>onSendMessageHandler()}>
          <IoIosSend title="Send" />
        </Button>
      </div>
      <RegisterModal onChange={n => setName(n)} />
    </div>
  );
};

export default Dashboard;