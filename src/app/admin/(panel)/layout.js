import Sidebar from "@/components/admin/Sidebar";
import Navbar from "@/components/admin/Navbar";

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen overflow-x-hidden bg-[#0b0b0b] text-white">
      <Sidebar />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col pl-64">
        <Navbar />
        <main className="flex-grow p-8 pt-28">{children}</main>
      </div>
    </div>
  );
}
