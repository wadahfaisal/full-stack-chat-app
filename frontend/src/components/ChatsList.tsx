import {
  getIncomingFriendsRequests,
  getRecentChats,
  getUserStatus,
} from "@/utils/new/helpers";
import SidebarLinks from "./SidebarLinks";
import SingleRecentChat from "./SingleRecentChat";

export default async function ChatsList() {
  const user = await getUserStatus();
  const recentChats = await getRecentChats();
  const unseenFriendsRequests = await getIncomingFriendsRequests();

  return (
    <ul className="menu menu-md bg-transparent rounded-box w-full p-0 [&_li>*]:rounded-none">
      <li className="menu-title">Chats</li>
      {recentChats?.map((chat) => (
        <SingleRecentChat userId={user.id} recentChat={chat} key={chat.id} />
      ))}
      {/* <SidebarLinks
        userId={user.id}
        initialUnseenRequestCount={unseenFriendsRequests.length}
      /> */}
    </ul>
  );
}
