
import React, { useState, useEffect } from 'react';
import { Terminal, LayoutDashboard, User, FolderKanban, Settings } from 'lucide-react';


interface NavbarProps {
  onNavigate: (page: 'home' | 'projects' | 'resume' | 'admin') => void;
  currentPage: 'home' | 'projects' | 'resume' | 'admin';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
      ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-2' 
      : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onNavigate('home')}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-white blur-lg opacity-10 group-hover:opacity-20 transition-opacity" />
            <div className="relative bg-zinc-900 border border-white/10 p-2 rounded-xl group-hover:scale-110 transition-transform">
              <Terminal className="w-5 h-5 text-white" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight text-white group-hover:text-zinc-200 transition-colors">
              Mayur <span className="text-zinc-400">Waghmare</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">XR Developer</span>
          </div>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          {[
            { id: 'home', label: 'Home', icon: null },
            { id: 'projects', label: 'Projects', icon: FolderKanban },
            { id: 'resume', label: 'Resume', icon: User },
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => onNavigate(item.id as any)}
              className={`relative px-4 py-2 text-sm font-medium transition-all rounded-lg flex items-center gap-2 ${
                currentPage === item.id 
                ? 'text-white bg-white/10' 
                : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.icon && <item.icon className="w-4 h-4" />}
              {item.label}
              {currentPage === item.id && (
                <div className="absolute bottom-0 left-2 right-2 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
              )}
            </button>
          ))}
          
          <div className="w-px h-6 bg-white/10 mx-2 hidden md:block" />

          <button 
            onClick={() => onNavigate('admin')}
            title="Admin Settings"
            className={`flex items-center justify-center p-2.5 rounded-xl transition-all ${
              currentPage === 'admin' 
              ? 'bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)]' 
              : 'bg-zinc-900 border border-white/10 text-zinc-300 hover:border-white/50 hover:text-white'
            }`}
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};




export default Navbar;
