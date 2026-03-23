import React, { useState, useEffect, useRef } from 'react';
import { Header, BottomNav } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { Plan } from './components/Plan';
import { History } from './components/History';
import { SocialAI } from './components/SocialAI';
import { motion, AnimatePresence } from 'motion/react';

const TABS = ['dashboard', 'plan', 'run', 'history', 'social'];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [direction, setDirection] = useState(0); // 1 for right, -1 for left
  const prevTabRef = useRef('dashboard');

  useEffect(() => {
    const prevIndex = TABS.indexOf(prevTabRef.current);
    const nextIndex = TABS.indexOf(activeTab);
    
    if (nextIndex > prevIndex) {
      setDirection(1);
    } else if (nextIndex < prevIndex) {
      setDirection(-1);
    }
    
    prevTabRef.current = activeTab;
  }, [activeTab]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 0,
    }),
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'plan': return <Plan />;
      case 'history': return <History />;
      case 'social': return <SocialAI />;
      case 'run': return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
          <div className="w-32 h-32 brand-gradient rounded-full flex items-center justify-center animate-pulse shadow-[0_0_50px_rgba(156,255,147,0.4)]">
            <span className="font-headline text-4xl font-black text-background">GO</span>
          </div>
          <h2 className="font-headline text-3xl font-bold uppercase italic">Active Session</h2>
          <p className="text-on-surface-variant max-w-xs">GPS signal acquired. Ready to track your threshold run.</p>
        </div>
      );
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary selection:text-background overflow-x-hidden">
      <Header />
      
      <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeTab}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 500, damping: 40, mass: 0.8 },
              opacity: { duration: 0.15 }
            }}
            className="w-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
