import React from 'react';
import { AudioLines, Twitter, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/5 bg-zinc-950 pt-16 pb-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-5 h-5 bg-zinc-800 rounded flex items-center justify-center text-white">
                <AudioLines className="w-3 h-3" />
              </div>
              <span className="text-zinc-100 font-medium tracking-tight text-sm">Khanisuno</span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed pr-8">
              The premier platform for Hindi audio storytelling. Connecting listeners with culture through voice.
            </p>
          </div>
          <div>
            <h4 className="text-zinc-100 font-medium text-xs mb-4">Product</h4>
            <ul className="space-y-3 text-xs text-zinc-500">
              <li><Link to="/" className="hover:text-zinc-300 transition-colors text-left block">Stories</Link></li>
              <li><Link to="/" className="hover:text-zinc-300 transition-colors text-left block">Audiobooks</Link></li>
              <li><Link to="/" className="hover:text-zinc-300 transition-colors text-left block">Pricing</Link></li>
              <li><Link to="/" className="hover:text-zinc-300 transition-colors text-left block">Download</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-zinc-100 font-medium text-xs mb-4">Company</h4>
            <ul className="space-y-3 text-xs text-zinc-500">
              <li><Link to="/" className="hover:text-zinc-300 transition-colors text-left block">About</Link></li>
              <li><Link to="/" className="hover:text-zinc-300 transition-colors text-left block">Careers</Link></li>
              <li><Link to="/" className="hover:text-zinc-300 transition-colors text-left block">Blog</Link></li>
              <li><Link to="/" className="hover:text-zinc-300 transition-colors text-left block">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-zinc-100 font-medium text-xs mb-4">Legal</h4>
            <ul className="space-y-3 text-xs text-zinc-500">
              <li><Link to="/PrivacyPolicy" className="hover:text-zinc-300 transition-colors text-left block">Privacy</Link></li>
              <li><Link to="/TermsOfService" className="hover:text-zinc-300 transition-colors text-left block">Terms</Link></li>
              <li><Link to="/" className="hover:text-zinc-300 transition-colors text-left block">Copyright</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
          <p className="text-[10px] text-zinc-600">© 2023 Khanisuno Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button className="text-zinc-600 hover:text-zinc-400 transition-colors"><Twitter className="w-4 h-4" /></button>
            <button className="text-zinc-600 hover:text-zinc-400 transition-colors"><Instagram className="w-4 h-4" /></button>
            <button className="text-zinc-600 hover:text-zinc-400 transition-colors"><Youtube className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;