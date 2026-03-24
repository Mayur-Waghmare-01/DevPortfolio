
import React, { useState, useRef } from 'react';
import { PortfolioData, Project } from '../types';
import { Mail, Linkedin, MapPin, Github, ExternalLink, Cpu, Gamepad2, BrainCircuit, PlayCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import SkillCard from '../components/SkillCard';

interface HomeProps {
  data: PortfolioData;
  onNavigate: (page: 'home' | 'projects' | 'resume' | 'admin') => void;
}


const Home: React.FC<HomeProps> = ({ data, onNavigate }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const homeConfig = data.homeConfig || {
    heroTitle: data.name,
    heroSubtitle: data.title,
    heroSummary: data.summary,
    heroBackgroundImage: '',
    overviewTitle: 'Overview',
    overviewSummary: '',
    overviewImage: ''
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section - Professional Game Dev Style */}
      <motion.header 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0 -z-20">
          <div className="w-full h-full bg-black" />
          {/* Overlays for depth and readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-50" />
          
          {/* Technical Grid Overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-white text-[10px] font-black tracking-[0.3em] uppercase mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            System Online // XR Simulation Engineer
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Massive Typography */}
            <h1 className="text-[12vw] md:text-[8vw] font-black leading-[0.85] tracking-tighter text-white uppercase mb-4">
              {homeConfig.heroTitle.split(' ').map((word, i) => (
                <span key={i} className={i === 1 ? "text-zinc-400 block" : "block"}>
                  {word}
                </span>
              ))}
            </h1>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-white/20" />
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-white/20" />
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg md:text-xl text-zinc-300 font-medium mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            {homeConfig.heroSubtitle}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <button 
              onClick={() => onNavigate('projects')}
              className="group relative px-8 py-4 bg-white text-black rounded-full font-black text-sm uppercase tracking-widest overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                Initialize Projects <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity" />
            </button>
            
            <button 
              onClick={() => onNavigate('resume')}
              className="px-8 py-4 bg-white/5 border border-white/10 backdrop-blur-md text-white rounded-full font-black text-sm uppercase tracking-widest hover:bg-white/10 transition-all"
            >
              Access Dossier
            </button>
          </motion.div>
        </div>

        {/* Technical Micro-labels */}
        <div className="absolute bottom-12 left-12 hidden xl:flex flex-col gap-4 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-white/30 rounded-full" />
            Lat: 19.0760° N // Long: 72.8777° E
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-white/20 rounded-full" />
            Core: Unity 2022.3 LTS
          </div>
        </div>

        <div className="absolute bottom-12 right-12 hidden xl:flex flex-col items-end gap-2 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
          <span>Build Version: 2.4.0-stable</span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className={`h-1 w-4 ${i < 4 ? 'bg-white/20' : 'bg-zinc-800'}`} />
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500"
        >
          <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-6 space-y-32">
        {/* Featured Projects Carousel */}
      <section className="space-y-12 relative group/carousel">
        <div className="flex items-end justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-2">Featured VR Projects</h2>
            <p className="text-zinc-500">A dynamic look into my latest immersive simulations.</p>
          </motion.div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <button 
                onClick={() => scroll('left')}
                className="p-2 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white hover:border-white/50 transition-all active:scale-90"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="p-2 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 hover:text-white hover:border-white/50 transition-all active:scale-90"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <button 
              onClick={() => onNavigate('projects')}
              className="text-white font-bold hover:underline flex items-center gap-2 text-sm"
            >
              View All
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {data.projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="flex-shrink-0 w-[85vw] md:w-[450px] snap-center group relative bg-zinc-800/40 rounded-3xl border border-zinc-800 overflow-hidden hover:border-white/50 transition-all flex flex-col cursor-pointer shadow-xl hover:shadow-white/5"
              onClick={() => onNavigate('projects')}
            >
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                  {project.techStack.map(tech => (
                    <span key={tech} className="px-2 py-0.5 rounded bg-white/10 backdrop-blur-md text-white text-[10px] font-bold border border-white/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-8 relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                    Project ID: {project.id.toUpperCase()}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                    Status: Verified
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-zinc-300 transition-colors">{project.title}</h3>
                <p className="text-zinc-400 leading-relaxed line-clamp-2 text-sm">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>


      {/* Quick Overview */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold text-white">{homeConfig.overviewTitle}</h2>
          <p className="text-zinc-400 leading-relaxed">
            {homeConfig.overviewSummary}
          </p>
          <div className="flex gap-4">
             <motion.div 
               whileHover={{ scale: 1.05 }}
               className="p-4 bg-zinc-800/50 rounded-2xl border border-zinc-800"
             >
                <Gamepad2 className="w-8 h-8 text-white mb-2" />
                <h4 className="font-bold text-white">VR Design</h4>
             </motion.div>
             <motion.div 
               whileHover={{ scale: 1.05 }}
               className="p-4 bg-zinc-800/50 rounded-2xl border border-zinc-800"
             >
                <Cpu className="w-8 h-8 text-zinc-400 mb-2" />
                <h4 className="font-bold text-white">Hardware</h4>
             </motion.div>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative aspect-square rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900/50"
        >
           {homeConfig.overviewImage && (
             <img 
               src={homeConfig.overviewImage} 
               alt="Overview" 
               className="object-cover w-full h-full opacity-60"
             />
           )}
           <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
        </motion.div>
      </section>



      {/* Footer */}
      <footer className="border-t border-zinc-800 pt-12 pb-8 flex flex-col md:flex-row items-center justify-between text-zinc-500 text-sm">
        <p>&copy; 2024 {data.name}. Built with Gemini & React.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {data.location}</span>
          <span className="flex items-center gap-1"><Cpu className="w-4 h-4" /> Unity / C# / VR</span>
        </div>
      </footer>
    </div>
  </div>
  );
};



export default Home;
