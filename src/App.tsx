import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import PlaceholderPage from "./pages/PlaceholderPage";
import { useApp } from "./contexts/AppContext";

const queryClient = new QueryClient();

const AppRoutes = () => {
  const { user, loading } = useApp();

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <Auth />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<PlaceholderPage title="Transações" />} />
            <Route path="/reports" element={<PlaceholderPage title="Relatórios" />} />
            <Route path="/goals" element={<PlaceholderPage title="Metas" />} />
            <Route path="/accounts" element={<PlaceholderPage title="Contas" />} />
            <Route path="/categories" element={<PlaceholderPage title="Categorias" />} />
            <Route path="/settings" element={<PlaceholderPage title="Configurações" />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <AppRoutes />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;