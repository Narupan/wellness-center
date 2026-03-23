import React, { useState } from 'react';
import { CheckCircle2, XCircle, Clock, Calendar as CalendarIcon, ChevronRight, Trophy, Zap, Target } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const planDays = [
  { day: 'Mon 12', km: '6KM', type: 'Recovery Run', pace: '6:15/km', status: 'completed' },
  { day: 'Tue 13', km: 'REST', type: 'Mobility Flow', status: 'missed' },
  { day: 'Wed 14', km: '10KM', type: 'Tempo Intervals', pace: '4:55/km', status: 'completed' },
  { day: 'Thu 15', km: '8.5KM', type: 'Threshold Sustained', pace: '4:45/km', status: 'current' },
  { day: 'Fri 16', km: 'REST', type: 'Full Recovery', status: 'upcoming' },
  { day: 'Sat 17', km: '18KM', type: 'Endurance Long', status: 'upcoming' },
];

const monthlyStats = [
  { month: 'March', totalKm: '245.8', goal: '280', completed: 87, status: 'on-track' },
  { month: 'February', totalKm: '210.5', goal: '200', completed: 105, status: 'completed' },
  { month: 'January', totalKm: '185.2', goal: '180', completed: 102, status: 'completed' },
];

const monthlyWeeks = [
  { week: 'Week 05', km: '48.2', status: 'completed', focus: 'Base Building' },
  { week: 'Week 06', km: '52.0', status: 'current', focus: 'Threshold' },
  { week: 'Week 07', km: '55.5', status: 'upcoming', focus: 'Volume Peak' },
  { week: 'Week 08', km: '35.0', status: 'upcoming', focus: 'Recovery' },
];

export function Plan() {
  const [view, setView] = useState<'weekly' | 'monthly'>('weekly');

  return (
    <div className="space-y-10 pb-20">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="font-label text-primary text-xs font-semibold tracking-[0.2em] uppercase">
              {view === 'weekly' ? 'Phase 02: Building Base' : 'Training Roadmap 2026'}
            </span>
            <span className="h-px w-12 bg-white/10" />
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none">
            {view === 'weekly' ? (
              <>Week 06 <span className="text-primary-dim">/ 16</span></>
            ) : (
              <>March <span className="text-primary-dim">Overview</span></>
            )}
          </h1>
          <p className="font-body text-on-surface-variant max-w-md">
            {view === 'weekly' 
              ? 'Focusing on aerobic capacity and sustained threshold intervals. Total volume: 52km.'
              : 'March is your peak volume month. Aiming for 280km total with focus on endurance.'}
          </p>
        </div>
        <div className="flex items-center bg-surface p-1 rounded-lg self-start md:self-auto border border-white/5">
          <button 
            onClick={() => setView('weekly')}
            className={cn(
              "px-6 py-2 rounded font-label text-xs uppercase tracking-widest transition-all",
              view === 'weekly' ? "bg-surface-high text-primary shadow-lg" : "text-on-surface-variant hover:text-white"
            )}
          >
            Weekly
          </button>
          <button 
            onClick={() => setView('monthly')}
            className={cn(
              "px-6 py-2 rounded font-label text-xs uppercase tracking-widest transition-all",
              view === 'monthly' ? "bg-surface-high text-primary shadow-lg" : "text-on-surface-variant hover:text-white"
            )}
          >
            Monthly
          </button>
        </div>
      </section>

      {/* Content with Slide Transition */}
      <div className="relative overflow-hidden min-h-[600px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={{ x: view === 'weekly' ? -20 : 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: view === 'weekly' ? 20 : -20, opacity: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 500, 
              damping: 40, 
              mass: 0.8,
              opacity: { duration: 0.15 }
            }}
            className="w-full"
          >
            {view === 'weekly' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {planDays.map((day) => (
                  <div 
                    key={day.day}
                    className={cn(
                      "p-5 rounded-xl border-l-2 transition-all group hover:bg-surface-high",
                      day.status === 'completed' && "bg-surface border-primary",
                      day.status === 'missed' && "bg-surface border-error opacity-80",
                      day.status === 'current' && "bg-surface-high border-primary ring-1 ring-primary/30",
                      day.status === 'upcoming' && "bg-surface/50 border-on-surface-variant/30"
                    )}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">{day.day}</span>
                      {day.status === 'completed' && <CheckCircle2 className="text-primary" size={16} />}
                      {day.status === 'missed' && <XCircle className="text-red-500" size={16} />}
                      {day.status === 'current' && <span className="bg-primary text-background text-[8px] font-bold px-1.5 py-0.5 rounded uppercase">Today</span>}
                      {day.status === 'upcoming' && <Clock className="text-on-surface-variant" size={16} />}
                    </div>
                    <div className="font-headline text-2xl font-bold leading-tight mb-1">{day.km}</div>
                    <div className="font-label text-[10px] text-on-surface-variant font-medium uppercase mb-4">{day.type}</div>
                    {day.pace && (
                      <div className="flex justify-between text-[10px] font-body text-on-surface-variant">
                        <span>PACE</span>
                        <span className="text-white">{day.pace}</span>
                      </div>
                    )}
                    {day.status === 'current' && (
                      <button className="mt-4 w-full brand-gradient text-background font-label text-[10px] font-bold py-2 rounded uppercase tracking-widest">Start Workout</button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-8">
                {/* Monthly Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {monthlyStats.map((stat) => (
                    <div key={stat.month} className="bg-surface p-6 rounded-2xl border border-white/5 space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="font-label text-xs text-on-surface-variant uppercase tracking-widest">{stat.month}</span>
                        {stat.status === 'completed' && <Trophy className="text-secondary" size={16} />}
                        {stat.status === 'on-track' && <Zap className="text-primary" size={16} />}
                      </div>
                      <div>
                        <div className="font-headline text-3xl font-bold">{stat.totalKm} <span className="text-sm font-normal text-on-surface-variant">KM</span></div>
                        <div className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mt-1">Goal: {stat.goal} KM</div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-[10px] font-label uppercase">
                          <span className="text-on-surface-variant">Progress</span>
                          <span className="text-primary">{stat.completed}%</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary transition-all duration-1000" 
                            style={{ width: `${stat.completed}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Monthly Weeks List */}
                <div className="bg-surface rounded-2xl border border-white/5 overflow-hidden">
                  <div className="p-6 border-b border-white/5 flex justify-between items-center">
                    <h3 className="font-headline text-xl font-bold uppercase tracking-tight">March Schedule</h3>
                    <Target className="text-on-surface-variant" size={20} />
                  </div>
                  <div className="divide-y divide-white/5">
                    {monthlyWeeks.map((week) => (
                      <div key={week.week} className="p-6 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-6">
                          <div className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center font-label text-xs font-bold",
                            week.status === 'completed' && "bg-primary/10 text-primary",
                            week.status === 'current' && "bg-primary text-background",
                            week.status === 'upcoming' && "bg-white/5 text-on-surface-variant"
                          )}>
                            {week.week.split(' ')[1]}
                          </div>
                          <div>
                            <div className="font-headline text-lg font-bold">{week.week}</div>
                            <div className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">{week.focus}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-8">
                          <div className="text-right">
                            <div className="font-headline text-lg font-bold">{week.km} <span className="text-xs font-normal text-on-surface-variant">KM</span></div>
                            <div className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">Target</div>
                          </div>
                          <ChevronRight className="text-on-surface-variant group-hover:text-white transition-colors" size={20} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
