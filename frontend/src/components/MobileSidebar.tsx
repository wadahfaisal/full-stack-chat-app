import MobileNavbar from "./MobileNavbar";

interface Props {
  children: React.ReactNode;
}
export default function MobileSidebar({ children }: Props) {
  return (
    <aside className="bg-base-100 min-h-screen w-full md:w-80 md:hidden md:p-4">
      {children}
      <MobileNavbar />
    </aside>
  );
}
