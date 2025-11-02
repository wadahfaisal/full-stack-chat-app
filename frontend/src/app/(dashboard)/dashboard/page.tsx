import { getUserStatus } from "@/utils/new/helpers";
import { ChatsList, ThemeController, UserInfo } from "@/components";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getUserStatus();

  return (
    <main className="md:hidden grid grid-rows-[auto,1fr,auto] min-h-full pt-4">
      <ThemeController />
      <ChatsList />
      <UserInfo />
    </main>
  );
}
