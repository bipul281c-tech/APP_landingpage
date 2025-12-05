import React from 'react';
import { AudioLines, ArrowRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (id?: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        if (id) {
          const element = document.getElementById(id);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100); // Slight delay to allow route change to render
    } else {
      if (id) {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <button onClick={() => handleNavClick()} className="flex items-center gap-2 group">
          <div className="w-6 h-6 bg-gradient-to-tr from-orange-500 to-indigo-600 rounded flex items-center justify-center text-white">
            <AudioLines className="w-4 h-4" />
          </div>
          <span className="text-zinc-100 font-medium tracking-tighter text-sm group-hover:text-white transition-colors">Khanisuno</span>
        </button>

        <div className="hidden md:flex items-center gap-8 text-xs font-medium">
          <button onClick={() => handleNavClick('features')} className="hover:text-zinc-100 transition-colors text-zinc-400">Features</button>
          <button onClick={() => handleNavClick('stories')} className="hover:text-zinc-100 transition-colors text-zinc-400">Library</button>
          <button onClick={() => handleNavClick()} className="hover:text-zinc-100 transition-colors text-zinc-400">For Creators</button>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => handleNavClick()} className="hidden md:block text-xs font-medium hover:text-zinc-100 transition-colors text-zinc-400">Log in</button>
          <button onClick={() => handleNavClick()} className="bg-zinc-100 text-zinc-950 hover:bg-white text-xs font-medium px-4 py-1.5 rounded-full transition-all flex items-center gap-2">
            <span>Get App</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;