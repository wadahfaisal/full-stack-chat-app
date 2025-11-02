import { getIncomingFriendsRequests, getUserStatus } from "@/utils/new/helpers";
import { FriendsRequestsList, CloseModalBtn } from "@/components";

export const dynamic = "force-dynamic";

const FriendsRequestsPage = async () => {
  const user = await getUserStatus();
  const incomingFriendsRequests = await getIncomingFriendsRequests();

  return (
    <>
      <dialog id="my_modal_1" className="modal md:modal-open">
        <div className="modal-box">
          <CloseModalBtn />
          <FriendsRequestsList
            incomingFriendRequests={incomingFriendsRequests}
            sessionId={user.id}
          />
        </div>
      </dialog>

      <main className="p-4 md:hidden">
        <FriendsRequestsList
          incomingFriendRequests={incomingFriendsRequests}
          sessionId={user.id}
        />
      </main>
    </>
  );
};

export default FriendsRequestsPage;
