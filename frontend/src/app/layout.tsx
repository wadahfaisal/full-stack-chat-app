import WebsocketProvider from "@/contexts/WebsocketContext";
import AppProvider from "@/contexts/AppProvider";
import { Metadata } from "next";
import "./index.css";
import { getUserStatus } from "../utils/new/helpers";

// Done after the video and optional: add page metadata
export const metadata: Metadata = {
  title: "FriendZone | Home",
  description: "Welcome to the FriendZone",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUserStatus();

  return (
    <html lang="en" data-theme="night">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
