import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Download,
  Save,
  BarChart3,
  ListTree,
  HelpCircle,
  LogOut,
  User,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface DashboardHeaderProps {
  activeView: "tree" | "bubble";
  setActiveView: (view: "tree" | "bubble") => void;
}

const DashboardHeader = ({
  activeView,
  setActiveView,
}: DashboardHeaderProps) => {
  const { user, logout } = useAuth();

  const handleDownloadReport = () => {
    toast.success("Descargando informe completo en Excel");
  };

  const handleSaveView = () => {
    toast.success("Vista actual guardada como favorita");
  };

  const handleLogout = () => {
    logout();
    toast.success("Sesión cerrada exitosamente");
  };

  return (
    <div className="flex items-center justify-between mb-6 px-4">
      <div>
        <h1 className="text-2xl md:text-3xl font-sora font-extrabold text-white">
          Segmentación de Usuarios
        </h1>
        <p className="text-sm md:text-base text-gray-300 mt-1">
          Visualiza, analiza y actúa sobre los segmentos de usuarios
        </p>
      </div>

      <div className="flex items-center space-x-2">
        <div className="bg-gray-800 rounded-md hidden md:flex">
          <Button
            variant="ghost"
            className={`rounded-r-none ${
              activeView === "tree" ? "bg-gray-700 text-white" : "text-gray-400"
            }`}
            onClick={() => setActiveView("tree")}
          >
            <ListTree className="h-4 w-4 mr-2" />
            Vista Jerárquica
          </Button>
          <Button
            variant="ghost"
            className={`rounded-l-none ${
              activeView === "bubble"
                ? "bg-gray-700 text-white"
                : "text-gray-400"
            }`}
            onClick={() => setActiveView("bubble")}
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Gráfico de Burbujas
          </Button>
        </div>

        {/* Mobile view selector */}
        <div className="md:hidden bg-gray-800 rounded-md">
          <Button
            variant="ghost"
            className={`rounded-r-none ${
              activeView === "tree" ? "bg-gray-700 text-white" : "text-gray-400"
            }`}
            onClick={() => setActiveView("tree")}
          >
            <ListTree className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            className={`rounded-l-none ${
              activeView === "bubble"
                ? "bg-gray-700 text-white"
                : "text-gray-400"
            }`}
            onClick={() => setActiveView("bubble")}
          >
            <BarChart3 className="h-4 w-4" />
          </Button>
        </div>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                className="border-light-blue text-light-blue hover:bg-light-blue/10"
                onClick={handleSaveView}
              >
                <Save className="h-4 w-4 md:mr-2" />
                <span className="hidden md:inline">Guardar vista</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Guardar configuración actual</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                className="border-light-blue text-light-blue hover:bg-light-blue/10"
                onClick={handleDownloadReport}
              >
                <Download className="h-4 w-4 md:mr-2" />
                <span className="hidden md:inline">Descargar reporte</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Descargar informe completo</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-white hover:bg-gray-800"
              >
                <HelpCircle className="h-5 w-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Ayuda sobre segmentación</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center space-x-2 text-white hover:bg-gray-800"
            >
              <User className="h-4 w-4" />
              <span className="hidden md:inline">{user?.name}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.name}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user?.email}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Cerrar sesión</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default DashboardHeader;
