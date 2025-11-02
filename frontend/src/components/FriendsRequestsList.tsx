"use client";
import useGetFriendsRequests from "@/hooks/useGetFriendRequests";
import { SingleFriendRequest } from "@/components";
import { useRouter } from "next/navigation";

interface Props {
  incomingFriendRequests: IncomingFriendRequest[];
  sessionId: string;
}

const FriendsRequestsList = ({ incomingFriendRequests, sessionId }: Props) => {
  const { friendsRequests, acceptRequest, rejectRequest } =
    useGetFriendsRequests(incomingFriendRequests, sessionId);

  return (
    <>
      {/* <h1 className="font-bold text-5xl mb-8">Friend Requests</h1> */}
      <h1 className="font-bold text-4xl mb-8 text-center">Friends Requests</h1>
      <div className="flex flex-col gap-4">
        {friendsRequests.length < 1 ? (
          <h3 className="text-xl font-bold text-zinc-500">No Requests Found</h3>
        ) : (
          friendsRequests.map((request) => (
            <SingleFriendRequest
              key={request.senderId}
              request={request}
              accepetRequest={acceptRequest}
              rejectRequest={rejectRequest}
            />
          ))
        )}
      </div>
    </>
  );
};

export default FriendsRequestsList;
