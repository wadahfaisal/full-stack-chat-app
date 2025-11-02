import Image from "next/image";
import { LogoutButton } from "@/components";
import { getUserStatus, logout } from "@/utils/new/helpers";

const UserInfo = async () => {
  const user = await getUserStatus();

  return (
    <div className="md:flex justify-between items-center mt-auto px-4 hidden ">
      <div className="flex align-items gap-2">
        <div className="relative w-10 h-10">
          <Image
            className="rounded-full"
            src={user.image as string}
            alt={`${user.name} profile image`}
            fill
          />
        </div>
        <div className="flex flex-col">
          <h5 className="text-base">{user.name}</h5>
          <p className="text-sm font-light">{user.email}</p>
        </div>
      </div>

      <LogoutButton />
    </div>
  );
};

export default UserInfo;
