
import { ClientSidebar } from "@/components/client/sidebar";
import { Header } from "@/components/header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-8">
            <ClientSidebar />
            <main className="flex-1">
                {children}
            </main>
        </div>
    </div>
  );
}
