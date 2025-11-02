import { UserPlus } from "lucide-react";

interface SingleFriendRequestProps {
  request: IncomingFriendRequest;
  accepetRequest: (senderId: string) => Promise<void>;
  rejectRequest: (senderId: string) => Promise<void>;
}

const SingleFriendRequest = ({
  request,
  accepetRequest,
  rejectRequest,
}: SingleFriendRequestProps) => {
  return (
    <div className="flex gap-4 items-center" key={request.senderId}>
      <UserPlus className="text-black" />
      <span className="font-medium text-lg">{request.senderEmail}</span>
      <button
        className="btn btn-info"
        aria-label="accept friend"
        onClick={() => accepetRequest(request.senderId)}
      >
        Accept
      </button>
      <button
        className="btn btn-error"
        aria-label="reject friend"
        onClick={() => rejectRequest(request.senderId)}
      >
        Reject
      </button>
    </div>
  );
};

export default SingleFriendRequest;
