import { getIncomingFriendsRequests, getUserStatus } from "@/utils/new/helpers";
import { ChatsList, SidebarLinks, ThemeController, UserInfo } from "./";

export default async function MainSidebar() {
  const user = await getUserStatus();
  const unseenFriendsRequests = await getIncomingFriendsRequests();

  return (
    // <aside className="bg-base-200 min-h-full w-80 p-4  grid grid-rows-[auto,1fr,auto]">
    <aside className="hidden bg-base-100 min-h-full w-full md:min-w-96  py-4 md:grid grid-rows-[auto,1fr,auto]">
      <ThemeController />
      <div className="flex">
        <SidebarLinks
          userId={user.id}
          initialUnseenRequestCount={unseenFriendsRequests}
        />
        <ChatsList />
      </div>
      <UserInfo />
      {/* <SidebarUserInfo /> */}
    </aside>
  );
}
