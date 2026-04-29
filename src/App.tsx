import { SnakeGame } from './SnakeGame';
import { MusicPlayer } from './MusicPlayer';
import { motion } from 'motion/react';
import { Github, Music, Gamepad2, Info } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#00FF41] font-mono flex flex-col p-8 overflow-hidden">
      {/* Header Section */}
      <header className="flex justify-between items-baseline mb-6 border-b border-[#00FF41]/30 pb-4">
        <div className="flex flex-col">
          <h1 className="text-7xl font-black tracking-tighter leading-none text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
            NEON<span className="text-[#FF00FF]">SNAKE</span>
          </h1>
          <p className="text-[10px] tracking-[0.3em] uppercase opacity-60 mt-2 font-bold">Neural Rhythm Interface v2.04</p>
        </div>
        <div className="flex gap-12 text-right">
          <div>
            <p className="text-[10px] uppercase opacity-40 mb-1 font-bold">Session Score</p>
            <p className="text-4xl font-black text-white">001,420</p>
          </div>
          <div>
            <p className="text-[10px] uppercase opacity-40 mb-1 font-bold">Global High</p>
            <p className="text-4xl font-black text-[#00FFFF]">003,850</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 grid grid-cols-12 gap-8 min-h-0 mb-6 overflow-hidden">
        {/* Sidebar: Tracklist & Status */}
        <div className="col-span-3 border-r border-[#00FF41]/20 pr-4 flex flex-col">
          <h2 className="text-[10px] uppercase tracking-widest opacity-40 mb-4 font-bold">Playlist / Neural Stream</h2>
          <div className="space-y-2 mb-8 overflow-y-auto pr-2">
            <div className="p-3 border border-[#00FF41] bg-[#00FF41]/10 rounded flex flex-col gap-1">
              <div className="flex justify-between items-center">
                <span className="text-white font-black text-xs">01. MIDNIGHT PROTOCOL</span>
                <span className="text-[8px] bg-[#00FF41] text-black px-1 font-black">PLAYING</span>
              </div>
              <span className="text-[9px] opacity-60 italic">AI SYNTH / 124 BPM</span>
            </div>
            <div className="p-3 border border-white/10 hover:border-[#00FFFF]/50 rounded flex flex-col gap-1 cursor-pointer transition-colors group">
              <span className="text-white/40 font-black text-xs group-hover:text-white transition-colors">02. ELECTRIC DREAMS</span>
              <span className="text-[9px] opacity-40 italic">NEO-JAZZ / 98 BPM</span>
            </div>
            <div className="p-3 border border-white/10 hover:border-[#FF00FF]/50 rounded flex flex-col gap-1 cursor-pointer transition-colors group">
              <span className="text-white/40 font-black text-xs group-hover:text-white transition-colors">03. GHOST MACHINE</span>
              <span className="text-[9px] opacity-40 italic">GLITCH-CORE / 140 BPM</span>
            </div>
          </div>
          
          <div className="mt-auto">
            <h2 className="text-[10px] uppercase tracking-widest opacity-40 mb-4 font-bold">System Status</h2>
            <div className="grid grid-cols-2 gap-2 text-[9px] font-bold">
              <div className="bg-white/5 p-2 border border-white/10">GPU: 42%</div>
              <div className="bg-white/5 p-2 border border-white/10">LATENCY: 12ms</div>
              <div className="bg-white/5 p-2 border border-white/10">SNAKE: v.2</div>
              <div className="bg-white/5 p-2 border border-white/10">AUDIO: 48kHz</div>
            </div>
          </div>
        </div>

        {/* Center: Game Board */}
        <div className="col-span-6 flex items-center justify-center relative">
          <SnakeGame />
        </div>

        {/* Right Sidebar: Visualizer & Instructions */}
        <div className="col-span-3 border-l border-[#00FF41]/20 pl-4 flex flex-col">
          <h2 className="text-[10px] uppercase tracking-widest opacity-40 mb-4 font-bold">Spectral Analysis</h2>
          <div className="flex-1 flex items-end justify-between gap-[2px] min-h-[200px]">
            {[...Array(12)].map((_, i) => (
              <motion.div 
                key={i}
                animate={{ height: [`${20 + Math.random() * 20}%`, `${40 + Math.random() * 40}%`, `${10 + Math.random() * 20}%`] }}
                transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "easeInOut" }}
                className="w-full bg-[#00FFFF]/80 hover:bg-[#00FFFF] transition-colors"
                style={{ height: `${20 + i * 5}%` }}
              />
            ))}
          </div>
          <div className="mt-8 border-t border-white/10 pt-4">
            <p className="text-[10px] opacity-40 uppercase mb-3 font-bold text-white">Neural Interface Keys</p>
            <div className="space-y-2 text-[11px] font-medium leading-relaxed">
              <p><span className="text-white bg-white/10 px-1 mr-2">[W,A,S,D]</span> Move Entity</p>
              <p><span className="text-white bg-white/10 px-1 mr-2">[SPACE]</span> Force Pause</p>
              <p><span className="text-white bg-white/10 px-1 mr-2">[R]</span> System Reboot</p>
              <p><span className="text-white bg-white/10 px-1 mr-2">[M]</span> Audio Mute</p>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Tray: Music Player */}
      <footer className="h-28 border-t border-[#00FF41]/30 pt-4 relative z-20">
        <MusicPlayer />
      </footer>

      {/* Global Aesthetics */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] select-none">
        <div className="scanlines absolute inset-0" />
      </div>
    </div>
  );
}
