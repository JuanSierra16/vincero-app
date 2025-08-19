import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  Bell,
  User,
  Settings,
  LogOut,
  UserCircle,
  ChevronDown,
} from "lucide-react";
import vinceroIcon from "/public/assets/BRANDING-VINCERO_2-LOGO PPAL-BLANCO.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface TopNavbarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

const TopNavbar = ({ isSidebarOpen, onToggleSidebar }: TopNavbarProps) => {
  const [notifications] = useState(3); // Estado para notificaciones

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-sidebar/95 backdrop-blur-sm border-b border-sidebar-border shadow-lg">
      <div className="flex items-center justify-between px-4 py-3 lg:px-6">
        {/* Lado izquierdo - Logo y botón de menú */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            className="p-2 hover:bg-sidebar-accent"
            onClick={onToggleSidebar}
          >
            {isSidebarOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>

          <div className="flex items-center gap-3">
            <img src={vinceroIcon} alt="Vincero Icon" className="h-8 w-auto" />
          </div>
        </div>

        {/* Lado derecho - Acciones del usuario */}
        <div className="flex items-center gap-3">
          {/* Notificaciones */}
          <Button
            variant="ghost"
            size="sm"
            className="p-2 hover:bg-sidebar-accent relative"
          >
            <Bell className="h-5 w-5" />
            {notifications > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 bg-status-red rounded-full text-xs flex items-center justify-center text-white font-medium">
                {notifications}
              </span>
            )}
          </Button>

          {/* Configuración */}
          <Button
            variant="ghost"
            size="sm"
            className="p-2 hover:bg-sidebar-accent"
          >
            <Settings className="h-5 w-5" />
          </Button>

          {/* Perfil del usuario */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 hover:bg-sidebar-accent p-2"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder-avatar.jpg" alt="Usuario" />
                  <AvatarFallback className="bg-sidebar-accent text-sidebar-foreground">
                    <UserCircle className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="hidden sm:flex flex-col items-start text-left">
                  <span className="text-sm font-medium text-sidebar-foreground">
                    Juan José
                  </span>
                  <span className="text-xs text-sidebar-foreground/70">
                    Administrador
                  </span>
                </div>
                <ChevronDown className="h-4 w-4 text-sidebar-foreground/70" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-56 bg-sidebar border-sidebar-border"
            >
              <DropdownMenuLabel className="text-sidebar-foreground">
                Mi Cuenta
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-sidebar-border" />

              <DropdownMenuItem className="text-sidebar-foreground hover:bg-sidebar-accent cursor-pointer">
                <User className="mr-2 h-4 w-4" />
                Perfil
              </DropdownMenuItem>

              <DropdownMenuItem className="text-sidebar-foreground hover:bg-sidebar-accent cursor-pointer">
                <Settings className="mr-2 h-4 w-4" />
                Configuración
              </DropdownMenuItem>

              <DropdownMenuSeparator className="bg-sidebar-border" />

              <DropdownMenuItem className="text-red-400 hover:bg-red-500/10 cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                Cerrar Sesión
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;
