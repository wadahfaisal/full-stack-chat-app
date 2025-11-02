"use client";
import { useWebsocketContext } from "@/contexts/WebsocketContext";
import { usePathname, useRouter } from "next/navigation";
import { chatHrefConstructor } from "@/lib/utils";
import { ChatNotification } from "@/components";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Image from "next/image";
import Link from "next/link";

interface ExtendedMsg extends Message {
  senderImg: string;
  senderName: string;
}

interface SingleRecentChatProps {
  userId: string;
  recentChat: RecentChat;
  // chatPartner: {
  //   lastMessage: Message | null;
  //   id: string;
  //   name: string;
  //   email: string;
  //   image: string;
  // };
}

const SingleRecentChat = ({ userId, recentChat }: SingleRecentChatProps) => {
  const [unseenMessages, setUnseenMessages] = useState<Message[]>([]);
  const router = useRouter();
  const pathname = usePathname();
  const socket = useWebsocketContext();

  useEffect(() => {
    const chatHandler = (message: ExtendedMsg) => {
      const isInChatPage =
        pathname ===
        `/dashboard/chat/${chatHrefConstructor(userId, message.senderId)}`;

      if (isInChatPage) return;

      toast.custom((t) => (
        <ChatNotification
          t={t}
          sessionId={userId}
          senderId={message.senderId}
          senderImg={message.senderImg}
          senderMessage={message.text}
          senderName={message.senderName}
        />
      ));

      setUnseenMessages([...unseenMessages, message]);
    };
    const newFriendHandler = () => {
      router.refresh();
    };

    socket.on("new_message", chatHandler);
    // socket.on("new_friend", newFriendHandler);

    return () => {
      socket.off("new_message");
      // socket.off("new_friend");
    };
  }, [pathname, userId, router, unseenMessages, socket]);

  useEffect(() => {
    if (pathname?.includes("chat")) {
      setUnseenMessages((prev) => {
        const unseenMessages = prev?.filter(
          (msg) => !pathname.includes(msg.senderId)
        );
        return unseenMessages;
      });
    }
  }, [pathname]);

  const unseenMessagesCount = unseenMessages.filter(
    (unseenMsg) => unseenMsg.senderId === recentChat.id
  ).length;

  return (
    <li key={recentChat.id} className="leading-none">
      <Link
        href={`/dashboard/chat/${chatHrefConstructor(userId, recentChat.id)}`}
      >
        <div className="relative h-9 w-9">
          <Image
            referrerPolicy="no-referrer"
            className="rounded-full"
            alt={`${recentChat.name} profile picture`}
            src={recentChat.image}
            fill
          />
        </div>
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-base-content">{recentChat.name}</span>

            {recentChat.lastMessage && (
              <p className="text-base-content">
                {/* <span className="text-zinc-400"> */}
                <span className="">
                  {recentChat.lastMessage.senderId === userId
                    ? "You: "
                    : `${recentChat.name.split(" ")[0]}: `}
                </span>
                {recentChat.lastMessage.text}
              </p>
            )}
          </div>
          {unseenMessagesCount > 0 && (
            <div className="badge badge-accent">{unseenMessagesCount}</div>
          )}
        </div>
      </Link>
    </li>
  );
};

export default SingleRecentChat;
