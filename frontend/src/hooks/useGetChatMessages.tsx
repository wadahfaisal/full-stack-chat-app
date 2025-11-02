import { useWebsocketContext } from "@/contexts/WebsocketContext";
import { Message } from "@/lib/validators/messageValidator";
import { useEffect, useRef, useState } from "react";

export default function useGetChatMessages(
  initialMessages: Message[],
  chatId: string
) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const socket = useWebsocketContext();

  useEffect(() => {
    const messageHandler = (message: Message) => {
      // setMessages([message, ...messages]);
      setMessages((prev) => [message, ...prev]);
    };

    socket.on("incoming_message", messageHandler);

    return () => {
      socket.off("incoming_message");
    };
  }, [chatId, socket]);

  return { messages };
}
