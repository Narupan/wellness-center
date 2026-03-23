import React from 'react';
import { LayoutGrid, Calendar, Play, History, Users, Settings } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface NavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/60 backdrop-blur-xl flex justify-between items-center px-6 h-20 bg-gradient-to-b from-background to-transparent">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
          <img 
            src="https://picsum.photos/seed/runner/100/100" 
            alt="Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <h1 className="text-primary text-3xl font-logo tracking-tight uppercase leading-none">RUN CLUB</h1>
      </div>
      <button className="text-on-surface-variant hover:text-secondary transition-colors">
        <Settings size={24} />
      </button>
    </header>
  );
}

export function BottomNav({ activeTab, setActiveTab }: NavProps) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'plan', label: 'Plan', icon: Calendar },
    { id: 'run', label: 'Run', icon: Play, isAction: true },
    { id: 'history', label: 'History', icon: History },
    { id: 'social', label: 'Social', icon: Users },
  ];

  return (
    <nav className="fixed bottom-0 w-full z-50 pb-safe bg-background/80 backdrop-blur-2xl border-t border-primary/10 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      <div className="flex justify-around items-center h-20 px-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          if (tab.isAction) {
            return (
              <div key={tab.id} className="relative -top-4">
                <motion.button 
                  whileTap={{ scale: 0.85 }}
                  onClick={() => setActiveTab(tab.id)}
                  className="w-14 h-14 brand-gradient rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(156,255,147,0.4)] transition-transform"
                >
                  <Icon className="text-background fill-current" size={32} />
                </motion.button>
              </div>
            );
          }
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative flex flex-col items-center justify-center transition-all duration-200 active:scale-90",
                activeTab === tab.id ? "text-primary" : "text-on-surface-variant opacity-60 hover:opacity-100"
              )}
            >
              <Icon size={24} className={cn(activeTab === tab.id && "fill-current")} />
              <span className="font-label text-[10px] uppercase font-semibold tracking-widest mt-1">{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTab"
                  transition={{ type: "spring", stiffness: 500, damping: 35, mass: 0.8 }}
                  className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full" 
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
