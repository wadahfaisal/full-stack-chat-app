import { ChatHeader, ChatInput, ChatMessages } from "@/components";
import { notFound } from "next/navigation";
import {
  getChatMessages,
  getChatPartner,
  getUserStatus,
} from "@/utils/new/helpers";

type ChatPageProps = {
  params: {
    chatId: string;
  };
};

const ChatPage = async ({ params }: ChatPageProps) => {
  const { chatId } = params;

  const user = await getUserStatus();
  const [userId1, userId2] = chatId.split("--");
  if (user.id !== userId1 && user.id !== userId2) {
    notFound();
  }

  const initialChatMessages = await getChatMessages(chatId);
  const chatPartner = await getChatPartner(chatId);

  console.log({ chatPartner });

  return (
    <main className="flex-1 justify-between flex flex-col h-full max-h-screen">
      <ChatHeader chatPartner={chatPartner} />
      <ChatMessages
        initialMessages={initialChatMessages}
        sessionId={user.id}
        currentUserImg={user.image}
        chatPartner={chatPartner}
        chatId={chatId}
      />
      <ChatInput chatPartner={chatPartner} chatId={chatId} />
    </main>
  );
};

export default ChatPage;
