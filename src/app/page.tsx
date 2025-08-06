import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Image from "next/image";
import Dashboard from "./_sections/dashboard";

export default function Home() {
  return (
    <SidebarProvider className="lg:min-h-[calc(100svh - 64px)]">
      <DashboardSidebar />
      <SidebarInset className="h-full overflow-auto">
        <Dashboard />
      </SidebarInset>
    </SidebarProvider>
  );
}
