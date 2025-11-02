"use client";
import { useRouter } from "next/navigation";

const CloseModalBtn = () => {
  const router = useRouter();
  return (
    <form method="dialog">
      <button
        className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
        onClick={() => router.back()}
      >
        ✕
      </button>
    </form>
  );
};

export default CloseModalBtn;
