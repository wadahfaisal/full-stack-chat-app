import { logout } from "@/utils/new/helpers";
import { signOut } from "next-auth/react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function useLogout() {
  const [isLoading, setIsLoading] = useState(false);
  const handleLogout = async () => {
    setIsLoading(true);
    try {
      // await signOut();
      await logout();
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return { handleLogout, isLoading };
}
