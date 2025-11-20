import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import FilterPanel from './components/FilterPanel';
import KPICards from './components/KPICards';
import DataTable from './components/DataTable';
import Button from './components/Button';
import { FileSpreadsheet, ChevronRight, Home } from 'lucide-react';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f6f8] flex flex-col font-sans">
      <Header onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        isCollapsed={isSidebarCollapsed}
        onCloseMobile={() => setIsSidebarOpen(false)} 
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      <main className={`
        pt-24 px-6 md:px-8 pb-10
        transition-all duration-300 ease-in-out
        ${isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}
      `}>
        <div className="max-w-[1600px] mx-auto space-y-6">
          {/* Breadcrumbs & Title */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
                <nav className="flex items-center gap-2 text-xs font-medium text-neutral-500 mb-2">
                    <Home size={12} className="text-neutral-400" />
                    <ChevronRight size={12} className="text-neutral-300" />
                    <span className="hover:text-primary-700 cursor-pointer">Smart Test Drive</span>
                    <ChevronRight size={12} className="text-neutral-300" />
                    <span className="hover:text-primary-700 cursor-pointer">Test Drive</span>
                    <ChevronRight size={12} className="text-neutral-300" />
                    <span className="text-primary-700">Reservations</span>
                </nav>
                <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">
                    Test Drive Reservations
                </h1>
            </div>

            {/* Top Actions */}
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                className="bg-white shadow-sm border-neutral-200 hover:bg-green-50 hover:text-green-700 hover:border-green-200 group w-full md:w-auto"
              >
                <FileSpreadsheet size={18} className="text-green-600 group-hover:text-green-700" />
                <span className="ml-2">Export to Excel</span>
              </Button>
            </div>
          </div>

          {/* Content Area */}
          <div className="space-y-6">
            <KPICards />
            <FilterPanel />
            <DataTable />
          </div>

          {/* Bottom visible UX hint */}
          <div className="text-center text-xs text-neutral-400 py-4">
            &copy; 2025 Dealer365 Inc. All rights reserved. Privacy Policy | Terms of Service
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default App;