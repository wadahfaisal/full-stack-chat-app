"use client";
import { useWebsocketContext } from "@/contexts/WebsocketContext";
import { navLinks } from "@/utils/navLinks";
import { useEffect, useState } from "react";
import Link from "next/link";

interface SidebarLinksProps {
  userId: string;
  initialUnseenRequestCount: number;
}

const SidebarLinks = ({
  initialUnseenRequestCount,
  userId,
}: SidebarLinksProps) => {
  const socket = useWebsocketContext();
  const [unseenRequestCount, setUnseenRequestCount] = useState<number>(
    initialUnseenRequestCount
  );

  useEffect(() => {
    const friendRequestHandler = () => {
      setUnseenRequestCount(unseenRequestCount + 1);
    };

    socket.on("incoming_friend_requests", friendRequestHandler);

    return () => {
      socket.off("incoming_friend_requests");
    };
  }, [userId, unseenRequestCount, socket]);

  return (
    <ul className="menu menu-xs bg-base-200 rounded-sm rounded-tl-none rounded-bl-none my-2 gap-3">
      {navLinks.map((link) => {
        const { href, icon, className, name } = link;

        return (
          <li key={href}>
            <Link
              href={href}
              className={className}
              data-tip={name}
              onClick={() => setUnseenRequestCount(0)}
            >
              {name === "Friends Requests" && unseenRequestCount > 0 && (
                <div className="badge badge-xs badge-accent rounded-badge absolute top-0 right-0">
                  {unseenRequestCount}
                </div>
              )}
              {icon}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default SidebarLinks;
