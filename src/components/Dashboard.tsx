import React, { useState, useEffect } from 'react';
import { Bolt, Moon, TrendingUp, Music, Play, Pause, SkipForward, SkipBack, ExternalLink, Loader2, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, LineChart, Line } from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { SessionAnimation } from './SessionAnimation';

const weeklyData = [
  { day: 'Mon', km: 8 },
  { day: 'Tue', km: 12 },
  { day: 'Wed', km: 7 },
  { day: 'Thu', km: 15 },
  { day: 'Fri', km: 10 },
  { day: 'Sat', km: 0 },
  { day: 'Sun', km: 0 },
];

const trendData = [
  { wk: 'Wk 01', pace: 4.8, vo2: 42 },
  { wk: 'Wk 02', pace: 4.6, vo2: 43 },
  { wk: 'Wk 03', pace: 4.7, vo2: 43 },
  { wk: 'Wk 04', pace: 4.4, vo2: 45 },
  { wk: 'Wk 05', pace: 4.2, vo2: 46 },
];

export function Dashboard() {
  const [spotifyData, setSpotifyData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);
  const [authStatus, setAuthStatus] = useState<'idle' | 'waiting' | 'success' | 'error'>('idle');
  const [isSessionStarting, setIsSessionStarting] = useState(false);

  const fetchSpotify = async () => {
    try {
      const response = await fetch('/api/spotify/playback');
      if (response.ok) {
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          const data = await response.json();
          setSpotifyData(data);
        }
      } else if (response.status === 401) {
        // Expected when not logged in, don't log as error
        setSpotifyData(null);
      }
    } catch (error) {
      console.error("Failed to fetch Spotify", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpotify();
    const interval = setInterval(fetchSpotify, 10000);
    
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'SPOTIFY_AUTH_SUCCESS') {
        setAuthStatus('success');
        setTimeout(() => {
          setIsConnecting(false);
          setAuthStatus('idle');
          fetchSpotify();
        }, 2000);
      }
    };
    window.addEventListener('message', handleMessage);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const handleConnectSpotify = async () => {
    setAuthStatus('waiting');
    try {
      const response = await fetch('/api/spotify/auth-url');
      if (!response.ok) throw new Error("Failed to get auth URL");
      
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const { url } = await response.json();
        window.open(url, 'spotify_auth', 'width=600,height=800');
      } else {
        throw new Error("Invalid response format from server");
      }
    } catch (error) {
      console.error("Failed to get Spotify auth URL", error);
      setAuthStatus('error');
    }
  };

  const handleStartSession = () => {
    setIsSessionStarting(true);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-10">
      <AnimatePresence>
        {isSessionStarting && (
          <SessionAnimation onClose={() => setIsSessionStarting(false)} />
        )}
      </AnimatePresence>

      {/* Quick Action - Clickable & Slidable */}
      <div className="md:col-span-12 lg:col-span-4 group relative">
        <motion.div 
          drag="y"
          dragConstraints={{ top: -100, bottom: 0 }}
          dragSnapToOrigin
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            // If slid up significantly, start session
            if (info.offset.y < -60) {
              handleStartSession();
            }
          }}
          onClick={handleStartSession}
          whileTap={{ scale: 0.98 }}
          className="relative h-full min-h-[220px] rounded-xl overflow-hidden brand-gradient p-8 flex flex-col justify-between shadow-[0_0_40px_rgba(156,255,147,0.2)] cursor-pointer select-none"
        >
          {/* Character Background Animation */}
          <div className="absolute right-[-20px] bottom-[-20px] opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none">
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [-2, 2, -2]
              }}
              transition={{ 
                y: { duration: 0.8, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <svg width="140" height="140" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="30" y="40" width="100" height="100" rx="40" fill="white" />
                <circle cx="65" cy="80" r="8" fill="#141414" />
                <circle cx="95" cy="80" r="8" fill="#141414" />
                <motion.path
                  d="M60 140V150M100 140V150"
                  stroke="white"
                  strokeWidth="8"
                  strokeLinecap="round"
                  animate={{ 
                    d: ["M60 140V150M100 140V145", "M60 140V145M100 140V150", "M60 140V150M100 140V145"]
                  }}
                  transition={{ duration: 0.3, repeat: Infinity }}
                />
              </svg>
            </motion.div>
          </div>

          <div className="flex justify-between items-start relative z-10">
            <div className="space-y-1">
              <span className="font-label text-background text-xs font-bold tracking-widest uppercase opacity-80">Quick Action</span>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-background animate-pulse" />
                <span className="font-label text-background text-[10px] uppercase tracking-widest opacity-60">Slide or Click</span>
              </div>
            </div>
            <Bolt className="text-background fill-current" size={32} />
          </div>
          <div className="relative z-10">
            <h2 className="font-headline text-background text-4xl font-extrabold tracking-tighter leading-none mb-2 uppercase">START SESSION</h2>
            <p className="font-label text-background/70 text-sm uppercase tracking-wider">Ready for your Threshold Run?</p>
          </div>

          {/* Slide Indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 opacity-30 group-hover:opacity-60 transition-opacity">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <TrendingUp className="text-background rotate-[-90deg]" size={14} />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Spotify Widget */}
      <div className="md:col-span-12 lg:col-span-8 bg-surface rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 border border-secondary/20 relative overflow-hidden min-h-[200px]">
        <AnimatePresence mode="wait">
          {isConnecting ? (
            <motion.div 
              key="connecting"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 w-full"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <Music className="text-secondary" size={20} />
                  <h4 className="font-headline text-xl font-bold uppercase tracking-tight">Spotify Integration</h4>
                </div>
                <button 
                  onClick={() => { setIsConnecting(false); setAuthStatus('idle'); }}
                  className="flex items-center gap-1 text-on-surface-variant hover:text-white transition-colors text-[10px] font-bold uppercase tracking-widest"
                >
                  <X size={16} /> Cancel
                </button>
              </div>

              {authStatus === 'idle' && (
                <div className="space-y-4">
                  <div className="bg-surface-high p-4 rounded-lg border border-white/5">
                    <p className="text-xs text-on-surface-variant leading-relaxed mb-3">
                      To connect Spotify, ensure you have configured your <span className="text-secondary font-bold">Client ID</span> and <span className="text-secondary font-bold">Client Secret</span> in the AI Studio Secrets panel.
                    </p>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-[10px] text-on-surface-variant uppercase tracking-widest">
                        <div className="w-1 h-1 rounded-full bg-secondary" />
                        <span>Callback URL: {window.location.origin}/auth/spotify/callback</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={handleConnectSpotify}
                    className="w-full py-3 bg-secondary text-background font-label text-xs font-bold uppercase tracking-widest rounded-md hover:bg-secondary/80 transition-all flex items-center justify-center gap-2"
                  >
                    Authorize with Spotify <ExternalLink size={14} />
                  </button>
                </div>
              )}

              {authStatus === 'waiting' && (
                <div className="flex flex-col items-center justify-center py-8 space-y-4">
                  <Loader2 className="animate-spin text-secondary" size={40} />
                  <div className="text-center">
                    <p className="font-headline text-lg font-bold">Waiting for Spotify...</p>
                    <p className="text-xs text-on-surface-variant">Please complete the authorization in the popup window.</p>
                  </div>
                </div>
              )}

              {authStatus === 'success' && (
                <div className="flex flex-col items-center justify-center py-8 space-y-4">
                  <CheckCircle2 className="text-primary" size={48} />
                  <div className="text-center">
                    <p className="font-headline text-xl font-bold text-primary">Connected Successfully!</p>
                    <p className="text-xs text-on-surface-variant">Your running pulse is now synced.</p>
                  </div>
                </div>
              )}

              {authStatus === 'error' && (
                <div className="flex flex-col items-center justify-center py-8 space-y-4">
                  <AlertCircle className="text-error" size={48} />
                  <div className="text-center">
                    <p className="font-headline text-lg font-bold text-error">Connection Failed</p>
                    <p className="text-xs text-on-surface-variant mb-4">Please check your API credentials and try again.</p>
                    <button 
                      onClick={() => setAuthStatus('idle')}
                      className="text-secondary text-[10px] font-bold uppercase tracking-widest underline"
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          ) : !spotifyData || !spotifyData.item ? (
            <motion.div 
              key="disconnected"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center text-center py-4"
            >
              <Music className="text-secondary mb-3 opacity-50" size={40} />
              <h4 className="font-headline text-xl font-bold mb-2">Connect Spotify</h4>
              <p className="text-xs text-on-surface-variant mb-4">Sync your running playlists for the ultimate performance.</p>
              <button 
                onClick={() => setIsConnecting(true)}
                className="px-6 py-2 bg-secondary text-background font-label text-[10px] font-bold uppercase tracking-widest rounded-md hover:bg-secondary/80 transition-colors"
              >
                Connect Now
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col md:flex-row items-center gap-6 w-full"
            >
              <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 shadow-lg relative group">
                <img 
                  src={spotifyData.item.album.images[0].url} 
                  alt="Album Art" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  {spotifyData.is_playing ? <Pause size={24} /> : <Play size={24} />}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Music size={12} className="text-secondary" />
                  <span className="font-label text-[10px] text-secondary uppercase tracking-widest">Now Playing</span>
                </div>
                <h4 className="font-headline text-2xl font-bold truncate">{spotifyData.item.name}</h4>
                <p className="text-sm text-on-surface-variant truncate">{spotifyData.item.artists.map((a: any) => a.name).join(', ')}</p>
                
                <div className="w-full h-1 bg-surface-high rounded-full mt-4 overflow-hidden">
                  <div 
                    className="h-full bg-secondary transition-all duration-1000" 
                    style={{ width: `${(spotifyData.progress_ms / spotifyData.item.duration_ms) * 100}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button className="text-on-surface hover:text-secondary transition-colors"><SkipBack size={20} /></button>
                <button className="w-12 h-12 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary hover:bg-secondary/20 transition-colors">
                  {spotifyData.is_playing ? <Pause size={24} /> : <Play size={24} />}
                </button>
                <button className="text-on-surface hover:text-secondary transition-colors"><SkipForward size={20} /></button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Weekly Progress */}
      <div className="md:col-span-12 lg:col-span-8 bg-surface rounded-xl p-8 flex flex-col justify-between border-l-4 border-primary">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="font-label text-on-surface-variant text-xs font-semibold tracking-[0.2em] uppercase mb-1">Weekly Mileage Progress</h3>
            <p className="font-headline text-5xl font-bold tracking-tighter">58.4 <span className="text-primary text-2xl font-normal">/ 72 KM</span></p>
          </div>
          <div className="text-right">
            <span className="text-primary font-headline text-xl font-bold italic">+12%</span>
            <p className="font-label text-on-surface-variant text-[10px] uppercase tracking-widest">vs last week</p>
          </div>
        </div>
        <div className="h-24 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <Bar dataKey="km" fill="#9cff93" radius={[2, 2, 0, 0]} />
              <XAxis dataKey="day" hide />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-between font-label text-[10px] text-on-surface-variant tracking-widest uppercase mt-2">
          {weeklyData.map(d => <span key={d.day} className={d.day === 'Fri' ? 'text-primary' : ''}>{d.day}</span>)}
        </div>
      </div>

      {/* Recap Memory Card */}
      <div className="md:col-span-12 lg:col-span-4 bg-surface-high rounded-xl p-6 border border-white/5 flex flex-col justify-between">
        <h3 className="font-label text-on-surface-variant text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Data Recap Memory</h3>
        <div className="space-y-4">
          {[
            { label: 'Today', value: '8.4', unit: 'KM' },
            { label: 'This Month', value: '142.5', unit: 'KM' },
            { label: 'Last 3 Years', value: '3,850.2', unit: 'KM' }
          ].map((stat) => (
            <div key={stat.label} className="flex justify-between items-end border-b border-white/5 pb-2">
              <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">{stat.label}</span>
              <span className="font-headline text-xl font-bold">
                {stat.value} <span className="text-[10px] font-normal text-primary">{stat.unit}</span>
              </span>
            </div>
          ))}
        </div>
        <button className="mt-4 w-full py-2 bg-white/5 hover:bg-white/10 rounded font-label text-[9px] font-bold uppercase tracking-widest transition-colors">
          View Full History
        </button>
      </div>

      {/* Next Run */}
      <div className="md:col-span-12 lg:col-span-5 relative rounded-xl overflow-hidden min-h-[300px] bg-surface">
        <img 
          src="https://picsum.photos/seed/trail/800/600" 
          alt="Trail" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="relative p-8 h-full flex flex-col justify-end">
          <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 rounded-full px-3 py-1 mb-6 self-start">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            <span className="font-label text-secondary text-[10px] font-bold uppercase tracking-widest">Next Run: 14h 22m</span>
          </div>
          <h3 className="font-headline text-3xl font-bold tracking-tighter mb-2">Threshold Intervals</h3>
          <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-4">
            <div>
              <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Target</p>
              <p className="font-headline text-lg font-bold">4:15 <span className="text-xs font-normal">min/km</span></p>
            </div>
            <div>
              <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Duration</p>
              <p className="font-headline text-lg font-bold">55 <span className="text-xs font-normal">min</span></p>
            </div>
            <div>
              <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">Zone</p>
              <p className="font-headline text-lg font-bold text-secondary uppercase">Z4</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trends */}
      <div className="md:col-span-12 lg:col-span-7 bg-surface rounded-xl p-8 border border-white/5">
        <div className="flex justify-between items-center mb-8">
          <h3 className="font-label text-on-surface-variant text-xs font-semibold tracking-[0.2em] uppercase">VO2 Max & Pace Trends</h3>
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5 font-label text-[10px] text-secondary uppercase font-bold">
              <span className="w-2 h-2 rounded-full bg-secondary" /> Avg Pace
            </span>
            <span className="flex items-center gap-1.5 font-label text-[10px] text-tertiary uppercase font-bold">
              <span className="w-2 h-2 rounded-full bg-tertiary" /> VO2 Max
            </span>
          </div>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <Line type="monotone" dataKey="pace" stroke="#00e3fd" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="vo2" stroke="#a68cff" strokeWidth={2} dot={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a1a', border: 'none', borderRadius: '8px', fontSize: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6 flex justify-between font-label text-[9px] text-on-surface-variant uppercase tracking-[0.3em]">
          {trendData.map(d => <span key={d.wk}>{d.wk}</span>)}
        </div>
      </div>

      {/* Training Load */}
      <div className="md:col-span-12 lg:col-span-4 bg-surface rounded-xl p-6">
        <h4 className="font-label text-on-surface-variant text-[10px] font-bold tracking-widest uppercase mb-4">Training Load Status</h4>
        <div className="flex items-center gap-6">
          <div className="relative w-24 h-24 flex items-center justify-center">
             <svg className="w-full h-full -rotate-90">
              <circle className="text-surface-high" cx="48" cy="48" r="40" fill="none" stroke="currentColor" strokeWidth="8" />
              <circle className="text-primary" cx="48" cy="48" r="40" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset="60" strokeLinecap="round" />
            </svg>
            <span className="absolute font-headline text-xl font-bold">78%</span>
          </div>
          <div>
            <p className="font-headline text-primary text-xl font-bold uppercase italic leading-none mb-1">Productive</p>
            <p className="font-body text-xs text-on-surface-variant leading-relaxed">Your fitness is improving and your training load is optimal.</p>
          </div>
        </div>
      </div>

      {/* Recovery */}
      <div className="md:col-span-12 lg:col-span-8 bg-surface rounded-xl p-6 flex flex-col md:flex-row items-center gap-8 border border-tertiary/10">
        <div className="flex-shrink-0 bg-tertiary/10 p-4 rounded-xl">
          <Moon className="text-tertiary fill-current" size={32} />
        </div>
        <div className="flex-grow">
          <h4 className="font-label text-on-surface-variant text-[10px] font-bold tracking-widest uppercase mb-1">Recovery Insight</h4>
          <p className="font-headline text-lg font-bold mb-2">Ready for High-Intensity</p>
          <p className="font-body text-sm text-on-surface-variant leading-relaxed">HRV is stable and sleep quality was 88%. You are well recovered for today's session.</p>
        </div>
        <button className="w-full md:w-auto px-6 py-3 bg-surface-high text-tertiary font-label text-[10px] font-bold uppercase tracking-widest rounded-md hover:bg-tertiary/20 transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
}
