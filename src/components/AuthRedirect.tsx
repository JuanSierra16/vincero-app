import React, { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

const AuthRedirect: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Si no está cargando y está autenticado, y está en la página de login
    if (!isLoading && isAuthenticated && location.pathname === "/login") {
      // Redirigir al dashboard
      navigate("/", { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate, location.pathname]);

  return null; // Este componente no renderiza nada
};

export default AuthRedirect;
