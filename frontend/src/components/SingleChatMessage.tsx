import { Message } from "@/lib/validators/messageValidator";
import { format } from "date-fns";
import Image from "next/image";

interface SingleChatMessageProps {
  message: Message;
  isCurrentUser: boolean;
  hasNextMsg: boolean;
  chatPartner: User;
  currentUserImg: string | null | undefined;
}

const SingleChatMessage = (props: SingleChatMessageProps) => {
  const { message, isCurrentUser, hasNextMsg, chatPartner, currentUserImg } =
    props;

  return (
    <div className={`chat ${isCurrentUser ? "chat-start" : "chat-end"}`}>
      <div className="chat-image avatar">
        <div className={`w-10 rounded-full ${hasNextMsg ? "invisible" : ""}`}>
          <Image
            className="rounded-full"
            fill
            src={isCurrentUser ? (currentUserImg as string) : chatPartner.image}
            alt="Profile picture"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
      <div
        className={`chat-bubble font-light pb-0 pt-2 px-2  ${
          isCurrentUser ? "chat-bubble-info" : "chat-bubble-error"
        }`}
      >
        {message.text}
      </div>
      <div className="chat-footer opacity-50">
        {format(message.timestamp, "HH:mm")}
      </div>
    </div>
  );
};

export default SingleChatMessage;
