import { MainSidebar, MobileSidebar, DashboardHome } from "@/components";
import WebsocketProvider from "@/contexts/WebsocketContext";
import { getUserStatus } from "@/utils/new/helpers";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default async function layout({ children }: Props) {
  const user = await getUserStatus();

  if (!user) {
    redirect("/login");
  }

  return (
    <WebsocketProvider user={user}>
      <div className="drawer drawer-open grid-cols-1 md:grid-cols-none">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content hidden md:block">
          {children}
          <DashboardHome />
        </div>
        <div className="drawer-side">
          <MainSidebar />
          <MobileSidebar>{children}</MobileSidebar>
        </div>
      </div>
    </WebsocketProvider>
  );
}
