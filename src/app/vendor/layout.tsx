
import { Header } from "@/components/header";

export default function VendorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
        {/* The vendor registration page has a full-screen bg, so we might not want a standard header */}
        {/* For a full dashboard, a sidebar layout would be appropriate here */}
        <main>
            {children}
        </main>
    </div>
  );
}
