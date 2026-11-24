import Sidebar from "./sidebar";
import Header from "./header";

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">
      <Sidebar />

      <div className="min-h-screen pl-64">
        <Header />

        <main className="px-8 py-8">{children}</main>
      </div>
    </div>
  );
}
