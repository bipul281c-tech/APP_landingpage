import React from 'react';
import { ArrowRight, Play, Plus } from 'lucide-react';

const stories = [
  { id: 1, title: 'Bhooton Ka Dera', genre: 'Horror', duration: '24 min', color: 'text-zinc-600' },
  { id: 2, title: 'Akbar Birbal', genre: 'Kids', duration: '15 min', color: 'text-zinc-600' },
  { id: 3, title: 'Love in Shimla', genre: 'Romance', duration: '45 min', color: 'text-zinc-600' },
];

const StoryList: React.FC = () => {
  return (
    <div id="stories" className="border-t border-white/5 bg-zinc-900/20">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-2xl font-medium text-white tracking-tight">Trending this week</h2>
            <p className="text-sm text-zinc-500 mt-2">Top charts across all genres.</p>
          </div>
          <button className="text-sm text-zinc-400 hover:text-white flex items-center gap-1 transition-colors group">
            View all <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stories.map((story, index) => (
            <div key={story.id} className="flex items-center gap-4 p-4 rounded-xl border border-transparent hover:border-white/5 hover:bg-white/5 transition-all group cursor-pointer">
              <div className="w-16 h-16 bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-600 relative overflow-hidden shrink-0">
                <span className="font-serif text-2xl font-bold opacity-20">0{index + 1}</span>
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[1px]">
                  <Play className="w-6 h-6 text-white fill-white ml-1" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-zinc-200 font-medium text-sm truncate">{story.title}</h4>
                <p className="text-xs text-zinc-500 mt-1">{story.genre} • {story.duration}</p>
              </div>
              <button className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-500 hover:bg-zinc-800 transition-all">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoryList;