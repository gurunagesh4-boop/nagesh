import React, { useState } from 'react';
import { LayoutDashboard, Scan, Menu, Shield } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Scanner from './components/Scanner';
import AnalysisView from './components/AnalysisView';
import { AnalysisResult } from './types';

type ViewState = 'dashboard' | 'scanner' | 'results';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScanComplete = (result: AnalysisResult) => {
    setAnalysisResult(result);
    setCurrentView('results');
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setCurrentView('scanner');
  };

  const NavItem = ({ view, icon, label }: { view: ViewState, icon: React.ReactNode, label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setMobileMenuOpen(false);
      }}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full transition-all ${
        currentView === view 
          ? 'bg-cyber-accent bg-opacity-10 text-cyber-accent border-r-2 border-cyber-accent' 
          : 'text-gray-400 hover:text-white hover:bg-cyber-800'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-cyber-900 text-gray-100 font-sans flex overflow-hidden">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 flex-col bg-cyber-900 border-r border-cyber-800 h-screen fixed top-0 left-0 z-20">
        <div className="p-6 flex items-center gap-3 border-b border-cyber-800">
          <div className="bg-cyber-accent p-2 rounded-lg">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-wider text-white">DroidShield</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <NavItem view="dashboard" icon={<LayoutDashboard className="w-5 h-5" />} label="Overview" />
          <NavItem view="scanner" icon={<Scan className="w-5 h-5" />} label="Malware Scanner" />
        </nav>

        <div className="p-6 border-t border-cyber-800">
          <div className="bg-cyber-800 rounded-lg p-4">
             <div className="text-xs text-cyber-accent font-bold mb-1">SYSTEM STATUS</div>
             <div className="flex items-center gap-2">
               <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
               <span className="text-sm text-gray-300">Online & Secure</span>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen relative">
        
        {/* Mobile Header */}
        <header className="md:hidden h-16 bg-cyber-900 border-b border-cyber-800 flex items-center justify-between px-4 sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-cyber-accent" />
            <span className="font-bold text-lg">DroidShield</span>
          </div>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-cyber-900 border-b border-cyber-800 z-40 p-4 space-y-2">
             <NavItem view="dashboard" icon={<LayoutDashboard className="w-5 h-5" />} label="Overview" />
             <NavItem view="scanner" icon={<Scan className="w-5 h-5" />} label="Malware Scanner" />
          </div>
        )}

        <div className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full overflow-y-auto">
          {currentView === 'dashboard' && <Dashboard />}
          {currentView === 'scanner' && <Scanner onScanComplete={handleScanComplete} />}
          {currentView === 'results' && analysisResult && (
            <AnalysisView result={analysisResult} onReset={handleReset} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;