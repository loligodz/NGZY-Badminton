import Sidebar from "@/components/admin/Sidebar";

export default function AdminDashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 bg-neutral-50 p-6 sm:p-8 print:bg-white print:p-0">
        {children}
      </div>
    </div>
  );
}
