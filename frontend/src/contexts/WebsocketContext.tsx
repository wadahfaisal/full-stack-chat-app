"use client";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect } from "react";
import { io, Socket } from "socket.io-client";

export const socket = io(process.env.NEXT_PUBLIC_BACKEND_BASE_URL);
export const WebsocketContext = createContext<Socket>(socket);

const WebsocketProvider = ({
  children,
  user,
}: {
  children: React.ReactNode;
  user: any;
}) => {
  const router = useRouter();

  useEffect(() => {
    socket.emit("connection", { user });

    socket.on("new_friend", () => {
      router.refresh();
    });

    // socket.on("incoming_message", (message) => {
    //   console.log({ incomingMessage: message });
    // });

    return () => {
      socket.off("new_friend");
    };
  }, [socket, router, user]);

  return (
    <WebsocketContext.Provider value={socket}>
      {children}
    </WebsocketContext.Provider>
  );
};

export const useWebsocketContext = () => {
  return useContext(WebsocketContext);
};

export default WebsocketProvider;
