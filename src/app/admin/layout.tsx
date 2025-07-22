
import { Sidebar } from "@/components/admin/sidebar";
import { Header } from "@/components/header";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        <Header />
        <main className="p-4 sm:p-6 lg:p-8 flex-grow">
            {children}
        </main>
      </div>
    </div>
  );
}
