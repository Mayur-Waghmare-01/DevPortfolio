
import React, { useState } from 'react';
import { PortfolioData, Project } from '../types';
import { Gamepad2, PlayCircle, ExternalLink } from 'lucide-react';

interface ProjectsProps {
  data: PortfolioData;
}

const Projects: React.FC<ProjectsProps> = ({ data }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <section id="projects">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-bold text-white mb-4">Featured VR Projects</h2>
            <p className="text-zinc-400 text-lg max-w-2xl">
              A collection of high-fidelity training modules, immersive simulations, and XR experiences built with Unity and C#.
            </p>
          </div>
          <div className="flex items-center gap-2 text-zinc-500 text-sm font-mono">
            <Gamepad2 className="w-4 h-4" />
            Interactive Showcase
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.projects.map((project) => (
            <div 
              key={project.id}
              className="group relative bg-zinc-800/40 rounded-3xl border border-zinc-800 overflow-hidden hover:border-white/50 transition-all flex flex-col cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                />
                {project.videoUrl && (
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md p-1.5 rounded-full shadow-lg text-black group-hover:scale-110 transition-transform">
                    <PlayCircle className="w-5 h-5" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                  {project.techStack.map(tech => (
                    <span key={tech} className="px-2 py-0.5 rounded bg-white/10 backdrop-blur-md text-white text-[10px] font-bold border border-white/20">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-zinc-300 transition-colors">{project.title}</h3>
                  <p className="text-zinc-400 mb-6 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {project.outcomes.slice(0, 2).map((outcome, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-zinc-500">
                        <span className="w-1 h-1 bg-white rounded-full" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button className="flex items-center gap-2 text-white font-bold text-sm hover:underline">
                  Project Spotlight
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" onClick={() => setSelectedProject(null)}>
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="relative aspect-video bg-black flex items-center justify-center">
              {selectedProject.videoUrl ? (
                <video 
                  src={selectedProject.videoUrl} 
                  className="w-full h-full object-contain" 
                  controls 
                  autoPlay 
                  muted 
                  playsInline
                />
              ) : (
                <img src={selectedProject.imageUrl} className="w-full h-full object-cover opacity-60" alt="" />
              )}
              {!selectedProject.videoUrl && (
                <div className="absolute inset-0 flex items-center justify-center text-zinc-500 italic text-sm">
                  (No video available)
                </div>
              )}
            </div>
            
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">{selectedProject.title}</h2>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map(t => (
                      <span key={t} className="text-xs font-mono text-white px-2 py-1 bg-white/10 rounded border border-white/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                {selectedProject.videoUrl && (
                  <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-bold uppercase tracking-wider">
                    <PlayCircle className="w-3 h-3" /> Live Demo
                  </span>
                )}
              </div>
              
              <p className="text-zinc-300 leading-relaxed mb-8 text-lg">{selectedProject.description}</p>
              
              <div className="bg-zinc-800/30 border border-zinc-800 rounded-2xl p-6">
                <h4 className="font-bold text-white mb-4 uppercase text-xs tracking-widest text-zinc-500">Project Impact & Outcomes</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedProject.outcomes.map((o, i) => (
                    <li key={i} className="flex items-start gap-3 text-zinc-400 text-sm">
                      <div className="mt-1.5 w-1.5 h-1.5 bg-white rounded-full flex-shrink-0 shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
              
              <button 
                onClick={() => setSelectedProject(null)}
                className="mt-12 w-full py-4 bg-white text-black rounded-xl hover:bg-zinc-200 transition-all font-bold tracking-wide active:scale-95"
              >
                Close Showcase
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
