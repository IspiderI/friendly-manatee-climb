import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useApp } from '@/contexts/AppContext';
import { ChevronsLeft, LayoutDashboard, ArrowLeftRight, PieChart, Target, Landmark, Tag, Settings, Menu, Sun, Moon } from 'lucide-react';
import { DateFilter } from './DateFilter';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/transactions', icon: ArrowLeftRight, label: 'Transações' },
  { to: '/reports', icon: PieChart, label: 'Relatórios' },
  { to: '/goals', icon: Target, label: 'Metas' },
  { to: '/accounts', icon: Landmark, label: 'Contas' },
  { to: '/categories', icon: Tag, label: 'Categorias' },
  { to: '/settings', icon: Settings, label: 'Configurações' },
];

const Layout = () => {
  const { user } = useApp();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/auth');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 h-16 border-b">
        <span className={`text-xl font-bold text-primary whitespace-nowrap ${!isSidebarOpen && 'hidden'}`}>FinControl Pro</span>
        <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          <ChevronsLeft className={`transition-transform ${!isSidebarOpen && 'rotate-180'}`} />
        </Button>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center p-2 rounded-lg hover:bg-secondary ${isActive ? 'bg-secondary text-primary font-semibold' : ''}`
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span className={`${!isSidebarOpen && 'hidden'}`}>{item.label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
            {user?.email?.charAt(0).toUpperCase()}
          </div>
          <div className={`ml-3 overflow-hidden ${!isSidebarOpen && 'hidden'}`}>
            <p className="text-sm font-medium truncate">{user?.email}</p>
            <button onClick={handleLogout} className="text-xs text-red-500 hover:underline">Sair</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-muted/40">
      <aside className={`hidden md:flex flex-col bg-card shadow-lg transition-all ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <SidebarContent />
      </aside>
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 flex items-center justify-between md:justify-end p-4 bg-card border-b">
           <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64">
                 <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between p-4 h-16 border-b">
                        <span className="text-xl font-bold text-primary">FinControl Pro</span>
                    </div>
                    <nav className="flex-1 p-4 space-y-2">
                        {navItems.map((item) => (
                        <NavLink key={item.to} to={item.to} className={({ isActive }) => `flex items-center p-2 rounded-lg hover:bg-secondary ${isActive ? 'bg-secondary text-primary font-semibold' : ''}`}>
                            <item.icon className="w-5 h-5 mr-3" />
                            <span>{item.label}</span>
                        </NavLink>
                        ))}
                    </nav>
                 </div>
              </SheetContent>
            </Sheet>
          </div>
          <div className="flex items-center space-x-4">
            <DateFilter />
            {/* Theme toggle can be added here */}
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;