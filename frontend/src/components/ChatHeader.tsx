"use client";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

type ChatHeaderProps = {
  chatPartner: User;
};

const ChatHeader = ({ chatPartner }: ChatHeaderProps) => {
  const router = useRouter();

  return (
    <div className="flex items-center place-self-start p-2 gap-2 bg-base-100 min-w-full">
      <button className="md:hidden" type="button" onClick={() => router.back()}>
        <ChevronLeft />
      </button>
      <div className="relative">
        <div className="relative w-6 sm:w-10 h-6 sm:h-10">
          <Image
            fill
            referrerPolicy="no-referrer"
            src={chatPartner.image}
            alt={`${chatPartner.name} profile picture`}
            className="rounded-full"
          />
        </div>
      </div>
      <div className="flex flex-col">
        <h3 className="text-lg">{chatPartner.name}</h3>
        <h5 className="text-sm prose">{chatPartner.email}</h5>
      </div>
    </div>
  );
};

export default ChatHeader;
