// import { WebsocketContext } from "@/contexts/WebsocketContext";
import { sendChatMessage } from "@/utils/new/helpers";
import axios from "axios";
import { KeyboardEventHandler, useContext, useRef, useState } from "react";
import toast from "react-hot-toast";

export default function useSendMessage(chatId: string) {
  // const socket = useContext(WebsocketContext);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputValue) return;
    setIsLoading(true);
    try {
      // await axios.post("/api/message/send", { text: inputValue, chatId });
      // socket.emit("newMessage", { text: inputValue, chatId });
      await sendChatMessage(inputValue, chatId);
      setInputValue("");
      textAreaRef.current?.focus();
    } catch {
      toast.error("somethin went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEnterKey: KeyboardEventHandler = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

  return {
    handleSendMessage,
    inputValue,
    handleEnterKey,
    textAreaRef,
    setInputValue,
    isLoading,
  };
}
