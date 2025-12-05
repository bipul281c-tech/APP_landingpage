import React from 'react';
import { PlayCircle, Smartphone, BookOpen, Shuffle, SkipBack, Pause, SkipForward, Repeat, Download } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-medium text-orange-200/80 mb-6">
          <span className="flex h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse"></span>
          Now streaming Premium Audiobooks
        </div>
        <h1 className="text-5xl sm:text-6xl font-medium text-white tracking-tight leading-[1.1] mb-6">
          Rediscover the magic of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-200">Hindi storytelling.</span>
        </h1>
        <p className="text-lg text-zinc-400 leading-relaxed mb-8 max-w-md">
          Immersive audio stories from India's best writers. Listen to classics, thrillers, and sleep stories on the Khanisuno Android app.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-zinc-100 text-zinc-950 hover:bg-white px-6 py-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all group">
            <PlayCircle className="w-4 h-4 fill-zinc-950 group-hover:scale-110 transition-transform" />
            <span>Start Listening Web</span>
          </button>
          <button className="bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 px-6 py-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition-all">
            <Smartphone className="w-4 h-4" />
            <span>Download Android App</span>
          </button>
        </div>
        
        <div className="mt-10 flex items-center gap-4 text-xs text-zinc-500">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-zinc-950 flex items-center justify-center text-zinc-400 text-[9px]">JD</div>
            <div className="w-8 h-8 rounded-full bg-zinc-700 border-2 border-zinc-950 flex items-center justify-center text-zinc-300 text-[9px]">AS</div>
            <div className="w-8 h-8 rounded-full bg-zinc-600 border-2 border-zinc-950 flex items-center justify-center text-zinc-200 text-[9px]">+2k</div>
          </div>
          <p>Join 10,000+ listeners today.</p>
        </div>
      </div>

      {/* UI Mockup Area */}
      <div className="relative lg:h-[600px] flex items-center justify-center">
        {/* Abstract blobs */}
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-orange-500/10 rounded-full blur-3xl"></div>
        
        {/* Player Card Mockup */}
        <div className="relative w-80 bg-zinc-900/90 border border-white/10 rounded-3xl p-6 shadow-2xl shadow-black/50 overflow-hidden transform rotate-[-3deg] hover:rotate-0 transition-all duration-700 ease-out backdrop-blur-sm">
          {/* Album Art */}
          <div className="w-full aspect-square bg-zinc-800 rounded-2xl mb-6 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-700 to-zinc-900 opacity-50"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-zinc-600" />
            </div>
            {/* Playing overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex gap-1 items-end h-8">
              <div className="w-1 bg-orange-500/80 rounded-full h-3 animate-[pulse_1s_ease-in-out_infinite]"></div>
              <div className="w-1 bg-orange-500/80 rounded-full h-6 animate-[pulse_1.2s_ease-in-out_infinite]"></div>
              <div className="w-1 bg-orange-500/80 rounded-full h-4 animate-[pulse_0.8s_ease-in-out_infinite]"></div>
              <div className="w-1 bg-orange-500/80 rounded-full h-7 animate-[pulse_1.5s_ease-in-out_infinite]"></div>
            </div>
          </div>

          {/* Song Info */}
          <div className="mb-6">
            <h3 className="text-zinc-100 font-semibold text-lg tracking-tight">Idgah</h3>
            <p className="text-zinc-500 text-sm">Munshi Premchand • 12 min</p>
          </div>

          {/* Progress Bar (Custom) */}
          <div className="w-full h-1 bg-zinc-800 rounded-full mb-2 flex items-center cursor-pointer group/progress">
            <div className="w-1/3 h-full bg-zinc-200 rounded-full relative group-hover/progress:bg-orange-400 transition-colors">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow opacity-0 group-hover/progress:opacity-100 transition-opacity"></div>
            </div>
          </div>
          <div className="flex justify-between text-[10px] text-zinc-600 font-medium mb-6">
            <span>04:12</span>
            <span>12:30</span>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between px-2">
            <button className="text-zinc-500 hover:text-zinc-300 transition-colors"><Shuffle className="w-4 h-4" /></button>
            <button className="text-zinc-300 hover:text-white transition-colors"><SkipBack className="w-5 h-5" /></button>
            <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform active:scale-95">
              <Pause className="w-5 h-5 fill-current" />
            </button>
            <button className="text-zinc-300 hover:text-white transition-colors"><SkipForward className="w-5 h-5" /></button>
            <button className="text-zinc-500 hover:text-zinc-300 transition-colors"><Repeat className="w-4 h-4" /></button>
          </div>
        </div>

        {/* Floating Notification */}
        <div className="absolute -bottom-6 -right-4 glass px-4 py-3 rounded-xl flex items-center gap-3 animate-[bounce_4s_infinite]">
          <div className="w-8 h-8 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center border border-green-500/20">
            <Download className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs text-zinc-200 font-medium">Download Complete</p>
            <p className="text-[10px] text-zinc-500">Listen offline anytime</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;