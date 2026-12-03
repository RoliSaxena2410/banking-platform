"use client";
import { ReactNode, useState } from "react"; import Sidebar from "./Sidebar"; import Header from "./Header";
interface AppLayoutProps { children: ReactNode; }
export default function AppLayout({ children, }: AppLayoutProps) { const [sidebarOpen, setSidebarOpen] = useState(false);
return ( <div className="min-h-screen bg-slate-50"> <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
TypeScript


  {sidebarOpen && (
    <div
      className="fixed inset-0 z-40 bg-black/40 lg:hidden"
      onClick={() => setSidebarOpen(false)}
    />
  )}

  <Header onMenuClick={() => setSidebarOpen(true)} />

  <main className="p-4 sm:p-6 lg:ml-64 lg:p-8">
    {children}
  </main>
</div>
); }