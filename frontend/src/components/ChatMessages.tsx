"use client";
import useGetChatMessages from "@/hooks/useGetChatMessages";
import { SingleChatMessage } from "@/components";
import { Message } from "@/lib/validators/messageValidator";
import { useRef } from "react";

type ChatMessagesProps = {
  initialMessages: Message[];
  sessionId: string;
  currentUserImg: string | null | undefined;
  chatPartner: User;
  chatId: string;
};

const ChatMessages = (props: ChatMessagesProps) => {
  const { initialMessages, sessionId, currentUserImg, chatPartner, chatId } =
    props;
  const { messages } = useGetChatMessages(initialMessages, chatId);
  const scroollDownRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="bg-base-200 flex h-full flex-1 flex-col-reverse gap-4 p-3 overflow-y-auto scrollbar-thumb-blue scrollbar-thumb-rounded scrollbar-track-blue-lighter scrollbar-w-2 scrolling-touch">
      <div ref={scroollDownRef} />
      {messages.map((message, index) => {
        const isCurrentUser = message.senderId === sessionId;
        const hasNextMsg =
          messages[index - 1]?.senderId === messages[index].senderId;

        return (
          <SingleChatMessage
            key={`${message.id}-${message.timestamp}`}
            chatPartner={chatPartner}
            hasNextMsg={hasNextMsg}
            isCurrentUser={isCurrentUser}
            message={message}
            currentUserImg={currentUserImg}
          />
        );
      })}
    </div>
  );
};

export default ChatMessages;
