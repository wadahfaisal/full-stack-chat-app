import { acceptFriend, rejectFriend } from "@/utils/new/helpers";
import { useWebsocketContext } from "@/contexts/WebsocketContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function useGetFriendsRequests(
  incomingFriendRequests: IncomingFriendRequest[],
  userId: string
) {
  const [friendsRequests, setFriendsRequests] = useState<
    IncomingFriendRequest[]
  >(incomingFriendRequests);
  const socket = useWebsocketContext();
  const router = useRouter();

  useEffect(() => {
    const friendRequestHandler = ({
      senderId,
      senderEmail,
    }: IncomingFriendRequest) => {
      setFriendsRequests([...friendsRequests, { senderId, senderEmail }]);
    };

    socket.on("incoming_friend_requests", friendRequestHandler);

    return () => {
      socket.off("incoming_friend_requests");
    };
  }, [friendsRequests, userId, socket]);

  const acceptRequest = async (senderId: string) => {
    try {
      // await axios.post("/api/friends/accept", { id: senderId });
      await acceptFriend(senderId);

      setFriendsRequests((prev) =>
        prev.filter((request) => request.senderId !== senderId)
      );

      router.refresh();
    } catch (error) {
      console.log(error);
    }
  };

  const rejectRequest = async (senderId: string) => {
    // await axios.post("/api/friends/reject", { id: senderId });
    await rejectFriend(senderId);

    setFriendsRequests((prev) =>
      prev.filter((request) => request.senderId !== senderId)
    );

    router.refresh();
  };

  return { friendsRequests, acceptRequest, rejectRequest };
}
