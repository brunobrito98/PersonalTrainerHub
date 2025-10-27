import { useState } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AdminDashboard } from "@/components/admin/dashboard";
import { AdminServices } from "@/components/admin/services";
import { AdminProducts } from "@/components/admin/products";
import { AdminSettings } from "@/components/admin/settings";
import {
  LayoutDashboard,
  Dumbbell,
  Package,
  Settings,
} from "lucide-react";

type AdminView = "dashboard" | "services" | "products" | "settings";

const menuItems = [
  {
    id: "dashboard" as AdminView,
    title: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "services" as AdminView,
    title: "Serviços",
    icon: Dumbbell,
  },
  {
    id: "products" as AdminView,
    title: "Produtos",
    icon: Package,
  },
  {
    id: "settings" as AdminView,
    title: "Configurações",
    icon: Settings,
  },
];

function AppSidebar({ currentView, onViewChange }: {
  currentView: AdminView;
  onViewChange: (view: AdminView) => void;
}) {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            <div className="text-xl font-bold">
              <span className="text-primary">FIT</span>
              <span>PRO</span>
            </div>
            <div className="text-xs text-muted-foreground font-normal">
              Painel Admin
            </div>
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => onViewChange(item.id)}
                    isActive={currentView === item.id}
                    data-testid={`sidebar-menu-${item.id}`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}

export default function Admin() {
  const [currentView, setCurrentView] = useState<AdminView>("dashboard");

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar currentView={currentView} onViewChange={setCurrentView} />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b bg-background">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <div className="text-sm text-muted-foreground">
              Bem-vindo ao painel administrativo
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6 bg-muted/30">
            {currentView === "dashboard" && <AdminDashboard />}
            {currentView === "services" && <AdminServices />}
            {currentView === "products" && <AdminProducts />}
            {currentView === "settings" && <AdminSettings />}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
