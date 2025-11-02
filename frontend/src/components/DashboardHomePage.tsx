"use client";
import { usePathname } from "next/navigation";

const DashboardHomePage = () => {
  const pathname = usePathname();

  if (pathname === "/dashboard") {
    return (
      <main className="min-h-screen flex items-center justify-center bg-base-300">
        <h1 className="font-bold text-4xl">Dashboard Home</h1>
      </main>
    );
  }

  return null;
};

export default DashboardHomePage;
