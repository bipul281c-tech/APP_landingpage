import React from 'react';
import { Mic2, Sparkles, WifiOff, Moon, Library } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <div id="features" className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-3xl font-medium text-white tracking-tight mb-4">Crafted for the listener.</h2>
      <p className="text-zinc-400 max-w-lg mb-12">We built Khanisuno with a focus on high-fidelity audio, seamless offline playback, and a curated library of Indian heritage.</p>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="md:col-span-2 group relative border border-white/5 bg-zinc-900/30 rounded-2xl p-8 overflow-hidden hover:border-white/10 transition-colors">
          <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-30 transition-opacity">
            <Mic2 className="w-32 h-32 text-zinc-500" />
          </div>
          <div className="relative z-10">
            <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-6 text-orange-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-medium text-zinc-100 mb-2">Immersive Soundscapes</h3>
            <p className="text-sm text-zinc-500 max-w-sm">Every story is engineered with 3D spatial audio and ambient background scores to transport you into the scene.</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="group relative border border-white/5 bg-zinc-900/30 rounded-2xl p-8 overflow-hidden hover:border-white/10 transition-colors">
          <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-6 text-indigo-400">
            <WifiOff className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-medium text-zinc-100 mb-2">Offline Mode</h3>
          <p className="text-sm text-zinc-500">Download your favorite stories and listen without internet. Perfect for commutes.</p>
        </div>

        {/* Card 3 */}
        <div className="group relative border border-white/5 bg-zinc-900/30 rounded-2xl p-8 overflow-hidden hover:border-white/10 transition-colors">
          <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-6 text-emerald-400">
            <Moon className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-medium text-zinc-100 mb-2">Sleep Timer</h3>
          <p className="text-sm text-zinc-500">Drift off to sleep with our specialized calming narration and auto-off timers.</p>
        </div>

        {/* Card 4 */}
        <div className="md:col-span-2 group relative border border-white/5 bg-zinc-900/30 rounded-2xl p-8 overflow-hidden hover:border-white/10 transition-colors flex items-center justify-between">
          <div>
            <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-6 text-rose-400">
              <Library className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-medium text-zinc-100 mb-2">Vast Library</h3>
            <p className="text-sm text-zinc-500 max-w-sm">From horror to romance, history to kids' fables. New content added weekly.</p>
          </div>
          {/* Visual Mockup of categories */}
          <div className="hidden sm:flex gap-2 opacity-50 pr-4">
            <div className="w-24 h-32 bg-zinc-800 rounded-lg border border-zinc-700 transform rotate-[-6deg] hover:rotate-[-8deg] transition-transform"></div>
            <div className="w-24 h-32 bg-zinc-800 rounded-lg border border-zinc-700 transform rotate-[6deg] hover:rotate-[8deg] transition-transform"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;