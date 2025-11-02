"use server";
import { messageArrayValidator } from "@/lib/validators/messageValidator";
import { notFound } from "next/navigation";
import { fetchRedis } from "./redis";
import { getFriendListByIds } from "./getAllFriends";
import { chatHrefConstructor } from "@/lib/utils";

export const getChatMessages = async (chatId: string) => {
  try {
    const unparsedMessages: string[] = await fetchRedis(
      "zrange",
      `chat:${chatId}:messages`,
      0,
      -1
    );

    const parsedMessages = unparsedMessages.map(
      (message) => JSON.parse(message) as Message
    );

    const reversedMessages = parsedMessages.reverse();

    const validatedMessages = messageArrayValidator.parse(reversedMessages);

    return validatedMessages;
  } catch (error) {
    notFound();
  }
};

export const getIncomingRequestSenderIds = async (userId: string) => {
  const IncomingRequestSenderIds = (await fetchRedis(
    "smembers",
    `user:${userId}:incoming_friend_requests`
  )) as string[];

  return IncomingRequestSenderIds;
};

export const getIncomingRequestsSenderEmails = async (userId: string) => {
  const incomingRequestSenderIds = await getIncomingRequestSenderIds(userId);

  const incomingRequestsSenderEmails = await Promise.all(
    incomingRequestSenderIds.map(async (senderId) => {
      const requestSender = JSON.parse(
        await fetchRedis("get", `user:${senderId}`)
      ) as User;

      return {
        senderId: senderId,
        senderUsername: requestSender.name,
        senderEmail: requestSender.email,
      };
    })
  );

  return incomingRequestsSenderEmails;
};

export const getRecentChats = async (userId: string) => {
  const friends = await getFriendListByIds(userId);

  const recentChats = await Promise.all(
    friends.map(async (friend) => {
      const [lastMessageRaw] = (await fetchRedis(
        "zrange",
        `chat:${chatHrefConstructor(userId, friend.id)}:messages`,
        -1,
        -1
      )) as string[];

      // return;
      // const lastMessage = JSON.parse(lastMessageRaw) as Message;
      let lastMessage: null | Message = null;
      if (lastMessageRaw) {
        lastMessage = JSON.parse(lastMessageRaw) as Message;
      }

      return { ...friend, lastMessage };
    })
  );

  return recentChats;
};
