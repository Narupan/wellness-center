import React from 'react';
import { History as HistoryIcon, ChevronRight, Zap, Trees, Map } from 'lucide-react';

const historyItems = [
  { id: 1, title: 'Sunset Ridge Sprint', date: 'Yesterday • 18:42 PM', distance: '12.4', pace: "4'12\"", type: 'Elite', icon: Map, color: 'text-primary' },
  { id: 2, title: 'Morning Tempo Run', date: 'OCT 24 • 06:15 AM', distance: '8.2', pace: "4'45\"", type: 'Tempo', icon: Zap, color: 'text-tertiary' },
  { id: 3, title: 'Trail Endurance Walk', date: 'OCT 20 • 09:00 AM', distance: '15.5', pace: "9'22\"", type: 'Endurance', icon: Trees, color: 'text-secondary' },
];

export function History() {
  return (
    <div className="space-y-10 pb-20">
      <section>
        <h2 className="font-headline text-5xl font-bold tracking-tighter text-primary mb-6 uppercase italic">History</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          <span className="px-4 py-1.5 bg-primary text-background rounded-md font-label text-xs font-semibold uppercase tracking-widest whitespace-nowrap">All Runs</span>
          <span className="px-4 py-1.5 bg-surface text-on-surface-variant rounded-md font-label text-xs font-semibold uppercase tracking-widest whitespace-nowrap">Marathon Prep</span>
          <span className="px-4 py-1.5 bg-surface text-on-surface-variant rounded-md font-label text-xs font-semibold uppercase tracking-widest whitespace-nowrap">Intervals</span>
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="font-label text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em] border-l-2 border-primary pl-4 mb-6">Past Sessions</h3>
        {historyItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="bg-surface hover:bg-surface-high transition-colors p-5 rounded-xl flex items-center justify-between group cursor-pointer">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-surface-high rounded-lg flex items-center justify-center">
                  <Icon className={item.color} size={24} />
                </div>
                <div>
                  <h4 className="font-headline text-lg font-bold text-white tracking-tight">{item.title}</h4>
                  <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">{item.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-8 text-right">
                <div className="hidden sm:block">
                  <p className="font-headline text-xl font-bold text-primary">{item.distance}<span className="text-[10px] font-label ml-1 text-on-surface-variant">KM</span></p>
                </div>
                <div className="hidden sm:block">
                  <p className="font-headline text-xl font-bold text-secondary">{item.pace}<span className="text-[10px] font-label ml-1 text-on-surface-variant">/KM</span></p>
                </div>
                <ChevronRight className="text-on-surface-variant group-hover:text-primary transition-colors" size={20} />
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
