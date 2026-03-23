import React from 'react';
import { motion } from 'motion/react';
import { X, Trophy, Zap, Heart } from 'lucide-react';

interface SessionAnimationProps {
  onClose: () => void;
}

export function SessionAnimation({ onClose }: SessionAnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] overflow-y-auto bg-background/95 backdrop-blur-md p-4 md:p-8 cursor-pointer"
    >
      <div className="min-h-full flex items-center justify-center py-8">
        <div className="max-w-md w-full text-center cursor-default relative bg-surface/50 p-6 md:p-8 rounded-3xl border border-white/5 backdrop-blur-sm" onClick={(e) => e.stopPropagation()}>
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-on-surface-variant hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full z-20"
        >
          <X size={24} />
        </button>
        {/* Character Container */}
        <div className="relative h-64 mb-12 flex items-center justify-center">
          {/* Background Glow */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute w-48 h-48 bg-primary/20 rounded-full blur-3xl"
          />

          {/* Cute Character (SVG Bird/Robot) */}
          <motion.div
            initial={{ y: 20, scale: 0.8 }}
            animate={{ 
              y: [0, -20, 0],
              rotate: [-2, 2, -2]
            }}
            transition={{ 
              y: { duration: 0.6, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 1.2, repeat: Infinity, ease: "easeInOut" }
            }}
            className="relative z-10"
          >
            <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Body */}
              <rect x="30" y="40" width="100" height="100" rx="40" fill="#9cff93" />
              {/* Eyes */}
              <motion.g
                animate={{ scaleY: [1, 0.1, 1] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
              >
                <circle cx="65" cy="80" r="8" fill="#141414" />
                <circle cx="95" cy="80" r="8" fill="#141414" />
              </motion.g>
              {/* Cheeks */}
              <circle cx="50" cy="95" r="6" fill="#ff9393" fillOpacity="0.4" />
              <circle cx="110" cy="95" r="6" fill="#ff9393" fillOpacity="0.4" />
              {/* Running Legs */}
              <motion.path
                d="M60 140V150M100 140V150"
                stroke="#9cff93"
                strokeWidth="8"
                strokeLinecap="round"
                animate={{ 
                  d: ["M60 140V150M100 140V145", "M60 140V145M100 140V150", "M60 140V150M100 140V145"]
                }}
                transition={{ duration: 0.3, repeat: Infinity }}
              />
              {/* Sweat Drop */}
              <motion.path
                d="M140 60C140 65.5228 135.523 70 130 70C124.477 70 120 65.5228 120 60C120 54.4772 130 40 130 40C130 40 140 54.4772 140 60Z"
                fill="#00e3fd"
                animate={{ 
                  y: [0, 10, 0],
                  opacity: [0, 1, 0]
                }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
              />
            </svg>
          </motion.div>
        </div>

        {/* Motivational Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-6"
        >
          <div className="inline-block px-4 py-1 bg-primary/10 border border-primary/20 rounded-full">
             <span className="font-label text-primary text-xs font-bold uppercase tracking-widest">Session Initializing</span>
          </div>
          
          <h2 className="font-headline text-5xl font-extrabold tracking-tighter uppercase leading-none">
            Let's Crush <br />
            <span className="text-primary italic">This Run!</span>
          </h2>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="mt-6 w-full py-5 bg-primary text-background font-label text-sm font-black uppercase tracking-[0.2em] rounded-2xl shadow-[0_10px_30px_rgba(156,255,147,0.3)]"
          >
            GO GO GO!
          </motion.button>
          
          <p className="font-body text-on-surface-variant text-lg max-w-xs mx-auto">
            Your body is ready, your mind is focused. Time to hit the pavement!
          </p>

          <div className="grid grid-cols-3 gap-4 pt-8">
            {[
              { icon: Zap, label: 'Energy', value: 'High' },
              { icon: Heart, label: 'Focus', value: '100%' },
              { icon: Trophy, label: 'Goal', value: 'Finish' }
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="bg-surface-high p-4 rounded-xl border border-white/5"
              >
                <item.icon className="text-secondary mx-auto mb-2" size={20} />
                <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">{item.label}</p>
                <p className="font-headline text-sm font-bold">{item.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Recap Memory Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="pt-8 border-t border-white/5"
          >
            <h4 className="font-label text-on-surface-variant text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Recap Memory</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Today', value: '8.4', unit: 'KM' },
                { label: 'This Month', value: '142.5', unit: 'KM' },
                { label: 'This Year', value: '1,240.8', unit: 'KM' },
                { label: 'Last 3 Years', value: '3,850.2', unit: 'KM' }
              ].map((stat) => (
                <div key={stat.label} className="bg-white/5 p-3 rounded-lg text-left border border-white/5">
                  <p className="font-label text-[9px] text-on-surface-variant uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="font-headline text-lg font-bold">
                    {stat.value} <span className="text-[10px] font-normal text-primary">{stat.unit}</span>
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <button 
            onClick={onClose}
            className="mt-8 text-on-surface-variant hover:text-white font-label text-[10px] font-bold uppercase tracking-widest transition-colors"
          >
            Maybe Later
          </button>
        </motion.div>
      </div>
    </div>
  </motion.div>
  );
}
