// "use client";
import useLogout from "@/hooks/useLogout";
import { logout } from "@/utils/new/helpers";
import { LogOut } from "lucide-react";

const LogoutButton = () => {
  // const { handleLogout, isLoading } = useLogout();

  return (
    <form action={logout}>
      <button
        type="submit"
        className="btn btn-square bg-transparent"
        // disabled={isLoading}
        // onClick={handleLogout}

        title="Logout"
      >
        {/* {isLoading ? (
        <span className="loading loading-spinner"></span>
        ) : ( */}
        <LogOut />
        {/* )} */}
      </button>
    </form>
  );
};

export default LogoutButton;
