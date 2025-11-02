import { Contact, UserPlus } from "lucide-react";

export const navLinks = [
  {
    href: "/dashboard/add-friend",
    name: "Add Friend",
    icon: <UserPlus />,
    className: "tooltip tooltip-right",
  },
  {
    href: "/dashboard/friend-requests",
    name: "Friends Requests",
    icon: <Contact />,
    className: "tooltip tooltip-right relative",
  },
];
