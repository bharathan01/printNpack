import AdminSidebar from "@/components/layout/AdminSidebar";
import AdminHeader from "@/components/layout/AdminHeader";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen overflow-hidden">
      <AdminSidebar />
      <div className="flex h-full flex-col overflow-hidden lg:ml-[260px]">
        <AdminHeader />
        <main
          className="flex-1 overflow-y-auto"
          style={{ backgroundColor: "var(--secondary)" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

