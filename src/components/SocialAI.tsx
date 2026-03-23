import React, { useState } from 'react';
import { Search, MapPin, Users, Clock, Loader2, Sparkles } from 'lucide-react';
import { findRunningSpots, predictCrowds } from '../services/aiService';
import { RunningSpot } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip } from 'recharts';

export function SocialAI() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [spots, setSpots] = useState<RunningSpot[]>([]);
  const [selectedSpot, setSelectedSpot] = useState<RunningSpot | null>(null);
  const [crowdData, setCrowdData] = useState<{ forecast: number[], summary: string } | null>(null);
  const [predicting, setPredicting] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    const results = await findRunningSpots(query);
    setSpots(results);
    setLoading(false);
  };

  const handleSpotSelect = async (spot: RunningSpot) => {
    setSelectedSpot(spot);
    setPredicting(true);
    const prediction = await predictCrowds(spot.name + " " + spot.location);
    setCrowdData(prediction);
    setPredicting(false);
  };

  const chartData = crowdData?.forecast.map((val, i) => ({ hour: `${i}:00`, level: val })) || [];

  return (
    <div className="space-y-8 pb-20">
      <section>
        <h2 className="font-headline text-4xl font-bold tracking-tighter text-primary mb-4 uppercase italic">AI Spot Finder</h2>
        <form onSubmit={handleSearch} className="relative">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search location or trail type (e.g., 'Parks in Bangkok' or 'Hilly trails')"
            className="w-full bg-surface border-none rounded-xl py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary transition-all"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
          <button 
            type="submit"
            disabled={loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-background p-2 rounded-lg hover:bg-primary-dim transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
          </button>
        </form>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Results List */}
        <div className="space-y-4">
          <h3 className="font-label text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em] border-l-2 border-primary pl-4">Recommended Spots</h3>
          <AnimatePresence mode="popLayout">
            {spots.length === 0 && !loading && (
              <p className="text-on-surface-variant text-sm italic">Search for a place to start exploring...</p>
            )}
            {spots.map((spot, idx) => (
              <motion.div 
                key={spot.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => handleSpotSelect(spot)}
                className={cn(
                  "bg-surface-high p-5 rounded-xl cursor-pointer transition-all border-l-4",
                  selectedSpot?.name === spot.name ? "border-primary bg-surface-high/80" : "border-transparent hover:border-secondary/50"
                )}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-headline text-xl font-bold">{spot.name}</h4>
                  <span className="text-[10px] font-label px-2 py-1 bg-background rounded uppercase tracking-tighter text-secondary">
                    {spot.difficulty}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant text-xs mb-3">
                  <MapPin size={14} />
                  <span>{spot.location}</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-4">{spot.description}</p>
                <div className="flex justify-between items-center">
                  <div className="flex gap-3">
                    <span className="text-[10px] font-label uppercase text-on-surface-variant">Surface: <span className="text-white">{spot.surface}</span></span>
                    <span className="text-[10px] font-label uppercase text-on-surface-variant">Popularity: <span className="text-white">{spot.popularity}/10</span></span>
                  </div>
                  <div className="flex items-center gap-1 text-primary text-[10px] font-bold uppercase">
                    <Clock size={12} />
                    <span>Best: {spot.bestTime}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* AI Prediction Panel */}
        <div className="space-y-4">
          <h3 className="font-label text-xs font-bold text-on-surface-variant uppercase tracking-[0.2em] border-l-2 border-secondary pl-4">AI Crowd Prediction</h3>
          <div className="bg-surface p-6 rounded-xl min-h-[400px] flex flex-col">
            {!selectedSpot ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                <Users size={48} className="text-on-surface-variant opacity-20 mb-4" />
                <p className="text-on-surface-variant text-sm">Select a spot to see AI-powered crowd predictions and best running times.</p>
              </div>
            ) : predicting ? (
              <div className="flex-1 flex flex-col items-center justify-center">
                <Loader2 className="animate-spin text-secondary mb-4" size={32} />
                <p className="text-on-surface-variant text-sm animate-pulse">Analyzing historical data and current trends...</p>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div>
                  <h4 className="font-headline text-2xl font-bold text-secondary mb-1">{selectedSpot.name}</h4>
                  <p className="text-xs text-on-surface-variant uppercase tracking-widest">24-Hour Crowd Forecast</p>
                </div>

                <div className="h-48 w-full bg-background/50 rounded-lg p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <Bar dataKey="level" fill="#00e3fd" radius={[2, 2, 0, 0]} />
                      <XAxis dataKey="hour" hide />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1a1a1a', border: 'none', borderRadius: '8px', fontSize: '10px' }}
                        itemStyle={{ color: '#00e3fd' }}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-secondary/10 border border-secondary/20 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles size={16} className="text-secondary" />
                    <span className="font-label text-[10px] font-bold uppercase text-secondary">AI Insight</span>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{crowdData?.summary}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-surface-high p-4 rounded-lg">
                    <span className="text-[9px] text-on-surface-variant uppercase tracking-widest block mb-1">Peak Crowd</span>
                    <span className="font-headline text-xl font-bold text-error">17:00 - 19:00</span>
                  </div>
                  <div className="bg-surface-high p-4 rounded-lg">
                    <span className="text-[9px] text-on-surface-variant uppercase tracking-widest block mb-1">Quiet Window</span>
                    <span className="font-headline text-xl font-bold text-primary">05:00 - 07:00</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
