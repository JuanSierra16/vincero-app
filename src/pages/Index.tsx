import React, { useState } from "react";
import NavigationSidebar from "@/components/NavigationSidebar";
import TopNavbar from "@/components/TopNavbar";
import CollapsibleFilters from "@/components/CollapsibleFilters";
import SegmentTreeView from "@/components/SegmentTreeView";
import SegmentBubbleChart from "@/components/SegmentBubbleChart";
import DashboardHeader from "@/components/DashboardHeader";
import SalesHistoryView from "@/components/SalesHistoryView";
import CustomerProfileView from "@/components/CustomerProfileView";
import AIAgentsView from "@/components/AIAgentsView";
import IntegrationsView from "@/components/IntegrationsView";

const Index = () => {
  const [activeView, setActiveView] = useState<"tree" | "bubble">("bubble");
  const [activeSection, setActiveSection] = useState<string>("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Función para manejar la selección de vista o sección
  const handleViewSelection = (view: "tree" | "bubble") => {
    setActiveView(view);
    setActiveSection("dashboard"); // Reset a dashboard cuando se cambia la vista
  };

  const handleSectionSelection = (section: string) => {
    setActiveSection(section);
    // Cerrar sidebar en móvil cuando se selecciona una sección
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const renderMainContent = () => {
    switch (activeSection) {
      case "sales":
        return <SalesHistoryView />;
      case "customers":
        return <CustomerProfileView />;
      case "ai-agents":
        return <AIAgentsView />;
      case "integrations":
        return <IntegrationsView />;
      case "abandonment-alerts":
        return (
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h1 className="text-2xl font-bold mb-4">
                🚨 Alertas de Abandono
              </h1>
              <p className="text-muted-foreground mb-6">
                Monitorea y gestiona las alertas de clientes que han abandonado
                el proceso de compra.
              </p>
              {/* Aquí puedes agregar el contenido específico para alertas de abandono */}
              <div className="grid gap-4">
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                  <h3 className="font-semibold text-red-500">
                    Cliente ID: 12345
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Abandonó carrito hace 2 horas
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Valor: $299.99
                  </p>
                </div>
                <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4">
                  <h3 className="font-semibold text-orange-500">
                    Cliente ID: 12346
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Abandonó checkout hace 1 hora
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Valor: $149.99
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      case "ai-recommendations":
        return (
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h1 className="text-2xl font-bold mb-4">🤖 Recomendaciones IA</h1>
              <p className="text-muted-foreground mb-6">
                Descubre insights y recomendaciones personalizadas generadas por
                inteligencia artificial.
              </p>
              {/* Aquí puedes agregar el contenido específico para recomendaciones IA */}
              <div className="grid gap-4">
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-500">
                    🎯 Oportunidad de Upselling
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Cliente ID: 12345 tiene alta probabilidad de comprar
                    producto premium
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Confianza: 87%
                  </p>
                </div>
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                  <h3 className="font-semibold text-green-500">
                    📈 Segmento en crecimiento
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Segmento "Tech Enthusiasts" muestra 23% de crecimiento
                    mensual
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Recomendación: Aumentar presupuesto de marketing
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <>
            <CollapsibleFilters />
            <DashboardHeader
              activeView={activeView}
              setActiveView={setActiveView}
            />
            <div className="space-y-6">
              {activeView === "tree" ? (
                <SegmentTreeView />
              ) : (
                <SegmentBubbleChart />
              )}
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-dashboard text-white">
      <TopNavbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={toggleSidebar}
      />

      <NavigationSidebar
        activeView={activeView}
        setActiveView={handleViewSelection}
        activeSection={activeSection}
        setActiveSection={handleSectionSelection}
        isOpen={isSidebarOpen}
        onToggle={toggleSidebar}
      />

      <div
        className={`flex-1 overflow-hidden transition-all duration-300 ${
          isSidebarOpen ? "lg:ml-80" : "lg:ml-0"
        }`}
      >
        <div className="p-4 lg:p-6 space-y-6 pt-24 lg:pt-24">
          {renderMainContent()}
        </div>
      </div>
    </div>
  );
};

export default Index;
