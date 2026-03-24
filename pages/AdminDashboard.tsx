
import React, { useState, useRef, useEffect } from 'react';
import { motion, Reorder, AnimatePresence } from 'framer-motion';
import { PortfolioData, Project } from '../types';
import { GeminiService } from '../services/geminiService';
import { 
  Plus, Save, Trash2, Sparkles, AlertCircle, 
  Database, FileText, Settings, Loader2, Video, Upload, Image as ImageIcon, X, Link as LinkIcon, CheckCircle2, BrainCircuit,
  GripVertical, Edit3, Eye, ArrowRight, Check, Brain
} from 'lucide-react';

interface AdminDashboardProps {
  data: PortfolioData;
  onUpdate: (newData: PortfolioData) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ data, onUpdate }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isGenerating, setIsGenerating] = useState<string | null>(null);
  const [refiningId, setRefiningId] = useState<string | null>(null);
  const [aiInstruction, setAiInstruction] = useState('');
  const [activeTab, setActiveTab] = useState<'projects' | 'profile' | 'skills' | 'home'>('projects');
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [aiRefinement, setAiRefinement] = useState<{
    projectId: string;
    field: 'description' | 'outcomes';
    original: string;
    refined: string;
    instruction: string;
    isLoading: boolean;
  } | null>(null);
  
  // Local draft state to prevent lag when typing with large base64 strings
  const [projectsDraft, setProjectsDraft] = useState<Project[]>(data.projects);
  const [skillsDraft, setSkillsDraft] = useState(data.skills);
  const [homeDraft, setHomeDraft] = useState(data.homeConfig || {
    heroTitle: '',
    heroSubtitle: '',
    heroSummary: '',
    heroBackgroundImage: '',
    overviewTitle: '',
    overviewSummary: '',
    overviewImage: ''
  });
  const [hasChanges, setHasChanges] = useState<Set<string>>(new Set());
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadConfig, setUploadConfig] = useState<{ id: string, type: 'image' | 'video' | 'home_hero' | 'home_overview' | 'resume' } | null>(null);

  const ai = new GeminiService();

  // Sync draft when external data changes (e.g., initial load)
  useEffect(() => {
    setProjectsDraft(data.projects);
    setSkillsDraft(data.skills);
    if (data.homeConfig) {
      setHomeDraft(data.homeConfig);
    }
  }, [data.projects, data.skills, data.homeConfig]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'GAM3D3V') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid developer credentials');
    }
  };

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: "New Simulation",
      techStack: ["Unity"],
      description: "Brief overview of the module.",
      outcomes: ["Result one"],
      imageUrl: "https://picsum.photos/seed/new/800/600",
      videoUrl: ""
    };
    setProjectsDraft([newProject, ...projectsDraft]);
    setHasChanges(prev => new Set(prev).add(newProject.id));
  };

  const deleteProject = (id: string) => {
    const updatedDraft = projectsDraft.filter(p => p.id !== id);
    setProjectsDraft(updatedDraft);
    onUpdate({ ...data, projects: updatedDraft });
    setHasChanges(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleProjectDraftUpdate = (id: string, field: keyof Project, value: any) => {
    setProjectsDraft(prev => prev.map(p => 
      p.id === id ? { ...p, [field]: value } : p
    ));
    setHasChanges(prev => new Set(prev).add(id));
  };

  const handleReorder = (newOrder: Project[]) => {
    setProjectsDraft(newOrder);
    setHasChanges(prev => new Set(prev).add('reorder'));
  };

  const saveProject = (id: string) => {
    const projectToSave = projectsDraft.find(p => p.id === id);
    if (!projectToSave) return;

    const updatedProjects = data.projects.map(p => p.id === id ? projectToSave : p);
    // If it's a new project not yet in data.projects
    if (!data.projects.find(p => p.id === id)) {
      updatedProjects.unshift(projectToSave);
    }

    onUpdate({ ...data, projects: updatedProjects });
    setHasChanges(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const saveAllProjects = () => {
    onUpdate({ ...data, projects: projectsDraft });
    setHasChanges(new Set());
  };

  const generateSpotlight = async (id: string) => {
    const project = projectsDraft.find(p => p.id === id);
    if (!project) return;
    
    setIsGenerating(id);
    const text = await ai.generateProjectExpansion(project.title, project.techStack);
    handleProjectDraftUpdate(id, 'description', text);
    setIsGenerating(null);
  };

  const refineDescription = async (id: string, instruction: string) => {
    const project = projectsDraft.find(p => p.id === id);
    if (!project) return;

    setIsGenerating(id);
    const text = await ai.refineText(project.description, instruction);
    handleProjectDraftUpdate(id, 'description', text);
    setIsGenerating(null);
    setRefiningId(null);
    setAiInstruction('');
  };

  const startAiRefinement = (projectId: string, field: 'description' | 'outcomes') => {
    const project = projectsDraft.find(p => p.id === projectId);
    if (!project) return;

    let original = '';
    if (field === 'description') {
      original = project.description;
    } else if (field === 'outcomes') {
      original = project.outcomes.join('\n');
    }

    setAiRefinement({
      projectId,
      field,
      original,
      refined: '',
      instruction: '',
      isLoading: false
    });
  };

  const executeAiRefinement = async () => {
    if (!aiRefinement || !aiRefinement.instruction) return;

    setAiRefinement(prev => prev ? { ...prev, isLoading: true } : null);
    
    try {
      const refined = await ai.refineText(aiRefinement.original, aiRefinement.instruction);
      setAiRefinement(prev => prev ? { ...prev, refined, isLoading: false } : null);
    } catch (err) {
      console.error(err);
      setAiRefinement(prev => prev ? { ...prev, isLoading: false } : null);
    }
  };

  const applyAiRefinement = () => {
    if (!aiRefinement || !aiRefinement.refined) return;

    const { projectId, field, refined } = aiRefinement;
    
    if (field === 'description') {
      handleProjectDraftUpdate(projectId, 'description', refined);
    } else if (field === 'outcomes') {
      const outcomesArray = refined.split('\n').map(s => s.trim()).filter(s => s.length > 0);
      handleProjectDraftUpdate(projectId, 'outcomes', outcomesArray);
    }

    setAiRefinement(null);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadConfig) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const { url } = await response.json();
        if (uploadConfig.type === 'home_hero') {
          setHomeDraft(prev => ({ ...prev, heroBackgroundImage: url }));
        } else if (uploadConfig.type === 'home_overview') {
          setHomeDraft(prev => ({ ...prev, overviewImage: url }));
        } else if (uploadConfig.type === 'resume') {
          onUpdate({ ...data, resumeUrl: url });
        } else {
          const field = uploadConfig.type === 'image' ? 'imageUrl' : 'videoUrl';
          handleProjectDraftUpdate(uploadConfig.id, field, url);
        }
      } else {
        alert('Failed to upload file to server.');
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert('Error uploading file.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black px-4">
        <div className="max-w-md w-full p-8 bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl">
          <div className="flex flex-col items-center mb-8">
            <div className="p-3 bg-white rounded-2xl mb-4">
              <Settings className="w-8 h-8 text-black" />
            </div>
            <h2 className="text-2xl font-bold text-white">Admin Terminal</h2>
            <p className="text-zinc-500 text-sm mt-2 text-center">Authentication required for core system access</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Access Key</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-white transition-all font-mono"
                placeholder="••••••••"
              />
            </div>
            {error && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>}
            <button className="w-full py-4 bg-white text-black rounded-xl font-black uppercase tracking-widest text-xs hover:bg-zinc-200 transition-all active:scale-95">
              Unlock Workspace
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto flex gap-8">
      {/* Sidebar */}
      <aside className="hidden lg:block w-64 space-y-2">
        <button 
          onClick={() => setActiveTab('home')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'home' ? 'bg-white/10 text-white border border-white/20' : 'text-zinc-400 hover:bg-zinc-800'}`}
        >
          <Settings className="w-5 h-5" /> Home Page
        </button>
        <button 
          onClick={() => setActiveTab('projects')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'projects' ? 'bg-white/10 text-white border border-white/20' : 'text-zinc-400 hover:bg-zinc-800'}`}
        >
          <Database className="w-5 h-5" /> Projects
        </button>
        <button 
          onClick={() => setActiveTab('profile')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'profile' ? 'bg-white/10 text-white border border-white/20' : 'text-zinc-400 hover:bg-zinc-800'}`}
        >
          <FileText className="w-5 h-5" /> Profile Info
        </button>
        <button 
          onClick={() => setActiveTab('skills')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'skills' ? 'bg-white/10 text-white border border-white/20' : 'text-zinc-400 hover:bg-zinc-800'}`}
        >
          <Sparkles className="w-5 h-5" /> Skills & Proficiency
        </button>
        
        <div className="pt-8 px-4 space-y-4">
          <div className="flex items-center gap-2 text-green-500 text-xs font-bold uppercase tracking-tighter">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            AI Core: Online
          </div>
          {hasChanges.size > 0 && (
            <div className="p-3 bg-white/10 border border-white/20 rounded-lg">
              <p className="text-[10px] text-zinc-400 font-bold uppercase mb-2">{hasChanges.size} Drafts Pending</p>
              <button 
                onClick={saveAllProjects}
                className="w-full py-2 bg-zinc-200 text-black rounded-md text-[10px] font-black uppercase"
              >
                Save All
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-white capitalize">{activeTab} Management</h2>
          {activeTab === 'projects' && (
            <div className="flex gap-3">
              <button 
                onClick={addProject}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-white rounded-lg font-bold text-xs border border-zinc-700 hover:bg-zinc-700 transition-all"
              >
                <Plus className="w-4 h-4" /> New Project
              </button>
              {hasChanges.size > 0 && (
                <button 
                  onClick={saveAllProjects}
                  className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg font-black text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                >
                  <Save className="w-4 h-4" /> Save All
                </button>
              )}
            </div>
          )}
          {activeTab === 'skills' && (
            <button 
              onClick={() => {
                const newSkills = [...skillsDraft, { name: 'New Category', skills: [] }];
                setSkillsDraft(newSkills);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-white rounded-lg font-bold text-xs border border-zinc-700 hover:bg-zinc-700 transition-all"
            >
              <Plus className="w-4 h-4" /> New Category
            </button>
          )}
        </div>

        {activeTab === 'projects' && (
          <div className="space-y-6">
            <Reorder.Group axis="y" values={projectsDraft} onReorder={handleReorder} className="space-y-4">
              {projectsDraft.map(project => (
                <Reorder.Item 
                  key={project.id} 
                  value={project}
                  className={`bg-zinc-900 border rounded-2xl p-4 transition-all flex items-center gap-4 group ${hasChanges.has(project.id) ? 'border-white/40 shadow-[0_0_15px_rgba(255,255,255,0.05)]' : 'border-zinc-800'}`}
                >
                  <div className="cursor-grab active:cursor-grabbing p-2 text-zinc-700 hover:text-zinc-400 transition-colors">
                    <GripVertical className="w-5 h-5" />
                  </div>
                  
                  <div className="w-24 h-16 rounded-lg overflow-hidden bg-black border border-zinc-800 flex-shrink-0">
                    {project.imageUrl ? (
                      <img src={project.imageUrl} className="w-full h-full object-cover opacity-60" alt="" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ImageIcon className="w-4 h-4 text-zinc-800" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-bold truncate">{project.title}</h3>
                    <p className="text-zinc-500 text-xs truncate">{project.techStack.join(', ')}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setEditingProjectId(project.id)}
                      className="p-2 bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 rounded-lg transition-all"
                      title="Edit Project"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => deleteProject(project.id)}
                      className="p-2 bg-zinc-800 text-zinc-400 hover:text-red-500 hover:bg-zinc-700 rounded-lg transition-all"
                      title="Delete Project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>

            {/* Edit Project Modal */}
            <AnimatePresence>
              {editingProjectId && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setEditingProjectId(null)}
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                  />
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-4xl bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                  >
                    {/* Modal Header */}
                    <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/50 backdrop-blur-md sticky top-0 z-10">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/10 rounded-lg">
                          <Edit3 className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">Edit Project</h3>
                          <p className="text-zinc-500 text-xs">Modify simulation parameters and assets</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => setEditingProjectId(null)}
                        className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-full transition-all"
                      >
                        <X className="w-6 h-6" />
                      </button>
                    </div>

                    {/* Modal Content */}
                    <div className="flex-1 overflow-y-auto p-8">
                      {projectsDraft.find(p => p.id === editingProjectId) && (
                        <div className="space-y-8">
                          {(() => {
                            const project = projectsDraft.find(p => p.id === editingProjectId)!;
                            return (
                              <div className="flex flex-col md:flex-row gap-8">
                                <div className="w-full md:w-1/3 space-y-4">
                                  {/* Media Preview Box */}
                                  <div className="relative group rounded-xl overflow-hidden aspect-video bg-black flex items-center justify-center border border-zinc-800">
                                    {project.videoUrl ? (
                                       <video 
                                        key={project.videoUrl}
                                        src={project.videoUrl} 
                                        className="w-full h-full object-cover" 
                                        muted 
                                        loop 
                                        autoPlay
                                      />
                                    ) : project.imageUrl ? (
                                       <img src={project.imageUrl} className="w-full h-full object-cover opacity-80" alt="" />
                                    ) : (
                                      <div className="flex flex-col items-center gap-2 text-zinc-700">
                                        <ImageIcon className="w-8 h-8 opacity-20" />
                                        <span className="text-[10px] uppercase tracking-widest font-bold">Waiting for content</span>
                                      </div>
                                    )}
                                  </div>
                                  
                                  {/* Media Controls */}
                                  <div className="space-y-4">
                                     <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                          <label className="text-[10px] text-zinc-500 uppercase font-bold flex items-center gap-1">
                                            <ImageIcon className="w-3 h-3" /> Image URL
                                          </label>
                                          {project.imageUrl && (
                                            <button onClick={() => handleProjectDraftUpdate(project.id, 'imageUrl', '')} className="text-[10px] text-red-500 hover:underline">Clear</button>
                                          )}
                                        </div>
                                        <div className="flex gap-2">
                                          <input 
                                            type="text" 
                                            value={project.imageUrl}
                                            onChange={(e) => handleProjectDraftUpdate(project.id, 'imageUrl', e.target.value)}
                                            className="flex-1 px-3 py-2 bg-black border border-zinc-800 rounded-lg text-[10px] text-zinc-300 outline-none focus:border-white/50"
                                            placeholder="Direct image link..."
                                          />
                                          <button 
                                            onClick={() => { setUploadConfig({ id: project.id, type: 'image' }); fileInputRef.current?.click(); }}
                                            className="p-2 bg-zinc-800 rounded-lg hover:text-white transition-colors"
                                            title="Upload Local Image"
                                          >
                                            <Upload className="w-4 h-4" />
                                          </button>
                                        </div>
                                     </div>

                                     <div className="space-y-2">
                                        <div className="flex justify-between items-center">
                                          <label className="text-[10px] text-zinc-500 uppercase font-bold flex items-center gap-1">
                                            <Video className="w-3 h-3" /> Video URL
                                          </label>
                                          {project.videoUrl && (
                                            <button onClick={() => handleProjectDraftUpdate(project.id, 'videoUrl', '')} className="text-[10px] text-red-500 hover:underline">Clear</button>
                                          )}
                                        </div>
                                        <div className="flex gap-2">
                                          <input 
                                            type="text" 
                                            value={project.videoUrl || ''}
                                            onChange={(e) => handleProjectDraftUpdate(project.id, 'videoUrl', e.target.value)}
                                            className="flex-1 px-3 py-2 bg-black border border-zinc-800 rounded-lg text-[10px] text-zinc-300 outline-none focus:border-white/50"
                                            placeholder="Direct .mp4 link..."
                                          />
                                          <button 
                                            onClick={() => { setUploadConfig({ id: project.id, type: 'video' }); fileInputRef.current?.click(); }}
                                            className="p-2 bg-zinc-800 rounded-lg hover:text-white transition-colors"
                                            title="Upload Local Video"
                                          >
                                            <Upload className="w-4 h-4" />
                                          </button>
                                        </div>
                                     </div>
                                  </div>
                                </div>

                                {/* Text Details */}
                                <div className="flex-1 space-y-6">
                                  <div className="space-y-2">
                                    <label className="text-[10px] text-zinc-500 uppercase font-bold">Project Title</label>
                                    <input 
                                      type="text" 
                                      value={project.title}
                                      onChange={(e) => handleProjectDraftUpdate(project.id, 'title', e.target.value)}
                                      className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white font-bold focus:outline-none focus:border-white/50"
                                      placeholder="Project Title"
                                    />
                                  </div>

                                  <div className="space-y-2">
                                    <label className="text-[10px] text-zinc-500 uppercase font-bold flex items-center justify-between">
                                      Description
                                      <button 
                                        onClick={() => startAiRefinement(project.id, 'description')}
                                        className="flex items-center gap-1.5 px-2 py-1 bg-zinc-800 text-zinc-300 text-[10px] font-bold rounded border border-zinc-700 hover:text-white transition-all"
                                      >
                                        <BrainCircuit className="w-3 h-3" /> AI Refine
                                      </button>
                                    </label>
                                    <textarea 
                                      rows={6}
                                      value={project.description}
                                      onChange={(e) => handleProjectDraftUpdate(project.id, 'description', e.target.value)}
                                      className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-zinc-300 text-sm focus:outline-none focus:border-white/30 resize-none"
                                    />
                                  </div>

                                  <div className="space-y-2">
                                    <label className="text-[10px] text-zinc-500 uppercase font-bold flex items-center justify-between">
                                      Outcomes (one per line)
                                      <button 
                                        onClick={() => startAiRefinement(project.id, 'outcomes')}
                                        className="flex items-center gap-1.5 px-2 py-1 bg-zinc-800 text-zinc-300 text-[10px] font-bold rounded border border-zinc-700 hover:text-white transition-all"
                                      >
                                        <BrainCircuit className="w-3 h-3" /> AI Refine
                                      </button>
                                    </label>
                                    <textarea 
                                      rows={4}
                                      value={project.outcomes.join('\n')}
                                      onChange={(e) => handleProjectDraftUpdate(project.id, 'outcomes', e.target.value.split('\n'))}
                                      className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-zinc-300 text-sm focus:outline-none focus:border-white/30 resize-none font-mono"
                                      placeholder="Outcome 1&#10;Outcome 2..."
                                    />
                                  </div>

                                  <div className="space-y-2">
                                    <label className="text-[10px] text-zinc-500 uppercase font-bold">Tech Stack (comma separated)</label>
                                    <input 
                                      type="text" 
                                      value={project.techStack.join(', ')}
                                      onChange={(e) => handleProjectDraftUpdate(project.id, 'techStack', e.target.value.split(',').map(s => s.trim()))}
                                      className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white text-xs font-mono"
                                      placeholder="Unity, C#, XR..."
                                    />
                                  </div>
                                </div>
                              </div>
                            );
                          })()}
                        </div>
                      )}
                    </div>

                    {/* Modal Footer */}
                    <div className="p-6 border-t border-zinc-800 bg-zinc-900/50 backdrop-blur-md flex justify-end gap-4">
                      <button 
                        onClick={() => setEditingProjectId(null)}
                        className="px-6 py-2 text-zinc-400 hover:text-white font-bold text-xs uppercase tracking-widest"
                      >
                        Close
                      </button>
                      <button 
                        onClick={() => {
                          saveProject(editingProjectId!);
                          setEditingProjectId(null);
                        }}
                        className="flex items-center gap-2 px-8 py-2 bg-white text-black rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-white/20"
                      >
                        <Save className="w-4 h-4" /> Save Changes
                      </button>
                    </div>

                    {/* AI Refinement Overlay */}
                    <AnimatePresence>
                      {aiRefinement && (
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 20 }}
                          className="absolute inset-0 z-50 bg-zinc-950 flex flex-col"
                        >
                          <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-white/10 rounded-lg">
                                <Brain className="w-5 h-5 text-white" />
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-white uppercase tracking-tighter">AI Text Refinement</h3>
                                <p className="text-zinc-500 text-[10px] uppercase tracking-widest">Refining {aiRefinement.field}</p>
                              </div>
                            </div>
                            <button 
                              onClick={() => setAiRefinement(null)}
                              className="p-2 text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-full transition-all"
                            >
                              <X className="w-6 h-6" />
                            </button>
                          </div>

                          <div className="flex-1 overflow-y-auto p-8 space-y-8">
                            <div className="space-y-4">
                              <label className="text-[10px] text-zinc-500 uppercase font-bold">Refinement Instructions</label>
                              <div className="flex gap-4">
                                <input 
                                  type="text"
                                  value={aiRefinement.instruction}
                                  onChange={(e) => setAiRefinement({...aiRefinement, instruction: e.target.value})}
                                  onKeyDown={(e) => e.key === 'Enter' && executeAiRefinement()}
                                  placeholder="e.g., 'Make it more technical', 'Focus on VR immersion', 'Shorten to one paragraph'..."
                                  className="flex-1 px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-white/50"
                                />
                                <button 
                                  onClick={executeAiRefinement}
                                  disabled={aiRefinement.isLoading || !aiRefinement.instruction}
                                  className="px-6 py-3 bg-white text-black rounded-xl font-black text-xs uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                  {aiRefinement.isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                                  Generate
                                </button>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[400px]">
                              <div className="flex flex-col space-y-2">
                                <label className="text-[10px] text-zinc-500 uppercase font-bold">Original Text</label>
                                <div className="flex-1 p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl text-zinc-400 text-sm overflow-y-auto leading-relaxed">
                                  {aiRefinement.original}
                                </div>
                              </div>
                              <div className="flex flex-col space-y-2">
                                <label className="text-[10px] text-zinc-500 uppercase font-bold">AI Refined Text</label>
                                <div className="flex-1 p-6 bg-black border border-white/10 rounded-2xl text-white text-sm overflow-y-auto leading-relaxed relative group">
                                  {aiRefinement.isLoading ? (
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                                      <div className="flex flex-col items-center gap-3">
                                        <Loader2 className="w-8 h-8 text-white animate-spin" />
                                        <span className="text-[10px] text-white uppercase tracking-widest animate-pulse">Processing Simulation...</span>
                                      </div>
                                    </div>
                                  ) : aiRefinement.refined ? (
                                    aiRefinement.refined
                                  ) : (
                                    <div className="h-full flex items-center justify-center text-zinc-700 italic">
                                      Enter instructions and click generate to see refined text...
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="p-6 border-t border-zinc-800 bg-zinc-900/50 flex justify-end gap-4">
                            <button 
                              onClick={() => setAiRefinement(null)}
                              className="px-6 py-2 text-zinc-400 hover:text-white font-bold text-xs uppercase tracking-widest"
                            >
                              Discard
                            </button>
                            <button 
                              onClick={applyAiRefinement}
                              disabled={!aiRefinement.refined}
                              className="flex items-center gap-2 px-8 py-2 bg-white text-black rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Check className="w-4 h-4" /> Apply Changes
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 space-y-8 max-w-4xl">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 uppercase font-bold">Display Name</label>
                  <input 
                    type="text" 
                    value={data.name} 
                    onChange={e => onUpdate({...data, name: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:border-white/50 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 uppercase font-bold">Headline</label>
                  <input 
                    type="text" 
                    value={data.title} 
                    onChange={e => onUpdate({...data, title: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:border-white/50 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 uppercase font-bold">Resume PDF URL</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={data.resumeUrl || ''} 
                      onChange={e => onUpdate({...data, resumeUrl: e.target.value})}
                      className="flex-1 px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:border-white/50 outline-none"
                      placeholder="https://example.com/resume.pdf"
                    />
                    <button 
                      onClick={() => { setUploadConfig({ id: 'profile', type: 'resume' }); fileInputRef.current?.click(); }}
                      className="p-3 bg-zinc-800 text-zinc-400 hover:text-white rounded-xl transition-colors"
                      title="Upload Resume PDF"
                    >
                      <Upload className="w-5 h-5" />
                    </button>
                  </div>
                </div>
             </div>
             <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase font-bold">Summary Bio</label>
                <textarea 
                  rows={5}
                  value={data.summary} 
                  onChange={e => onUpdate({...data, summary: e.target.value})}
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:border-white/50 outline-none resize-none"
                />
             </div>
             <div className="flex justify-end">
                <button 
                  onClick={() => onUpdate(data)}
                  className="flex items-center gap-2 px-8 py-3 bg-white text-black rounded-xl font-black uppercase tracking-widest text-xs shadow-[0_4px_20px_rgba(255,255,255,0.3)]"
                >
                  <Save className="w-5 h-5" /> Persist Profile
                </button>
             </div>
          </div>
        )}
        {activeTab === 'skills' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <p className="text-zinc-400 text-sm">Manage your technical skills, proficiency levels, and expertise descriptions.</p>
              <button 
                onClick={() => onUpdate({ ...data, skills: skillsDraft })}
                className="flex items-center gap-2 px-6 py-2 bg-white text-black rounded-xl font-black text-xs uppercase tracking-widest"
              >
                <Save className="w-4 h-4" /> Save Skills
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {skillsDraft.map((category, catIdx) => (
                <div key={catIdx} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6">
                  <div className="flex justify-between items-center border-b border-zinc-800 pb-4">
                    <input 
                      type="text" 
                      value={category.name}
                      onChange={(e) => {
                        const newSkills = [...skillsDraft];
                        newSkills[catIdx].name = e.target.value;
                        setSkillsDraft(newSkills);
                      }}
                      className="bg-transparent text-lg font-bold text-white focus:outline-none focus:border-white border-b border-transparent flex-1"
                    />
                    <button 
                      onClick={() => {
                        const newSkills = skillsDraft.filter((_, i) => i !== catIdx);
                        setSkillsDraft(newSkills);
                      }}
                      className="text-zinc-600 hover:text-red-500 p-2"
                      title="Delete Category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-6">
                    {category.skills.map((skill, skillIdx) => (
                      <div key={skillIdx} className="space-y-3 p-4 bg-black rounded-xl border border-zinc-800/50 group/skill relative">
                        <button 
                          onClick={() => {
                            const newSkills = [...skillsDraft];
                            newSkills[catIdx].skills = newSkills[catIdx].skills.filter((_, i) => i !== skillIdx);
                            setSkillsDraft(newSkills);
                          }}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center text-zinc-500 hover:text-red-500 opacity-0 group-hover/skill:opacity-100 transition-opacity"
                          title="Delete Skill"
                        >
                          <X className="w-3 h-3" />
                        </button>
                        <div className="flex justify-between gap-4">
                          <input 
                            type="text" 
                            value={skill.name}
                            onChange={(e) => {
                              const newSkills = [...skillsDraft];
                              newSkills[catIdx].skills[skillIdx].name = e.target.value;
                              setSkillsDraft(newSkills);
                            }}
                            className="bg-transparent text-sm font-bold text-white focus:outline-none border-b border-zinc-800 focus:border-white flex-1"
                          />
                          <div className="flex items-center gap-2">
                            <input 
                              type="number" 
                              min="0" 
                              max="100"
                              value={skill.proficiency}
                              onChange={(e) => {
                                const newSkills = [...skillsDraft];
                                newSkills[catIdx].skills[skillIdx].proficiency = parseInt(e.target.value) || 0;
                                setSkillsDraft(newSkills);
                              }}
                              className="w-16 px-2 py-1 bg-zinc-900 border border-zinc-800 rounded text-xs text-white text-center outline-none"
                            />
                            <span className="text-[10px] text-zinc-500 font-bold">%</span>
                          </div>
                        </div>
                        
                        <textarea 
                          rows={2}
                          value={skill.description || ''}
                          onChange={(e) => {
                            const newSkills = [...skillsDraft];
                            newSkills[catIdx].skills[skillIdx].description = e.target.value;
                            setSkillsDraft(newSkills);
                          }}
                          className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-[10px] text-zinc-400 outline-none focus:border-white/30 resize-none"
                          placeholder="Brief description of expertise..."
                        />
                      </div>
                    ))}
                    
                    <button 
                      onClick={() => {
                        const newSkills = [...skillsDraft];
                        newSkills[catIdx].skills.push({ name: 'New Skill', proficiency: 50, description: '' });
                        setSkillsDraft(newSkills);
                      }}
                      className="w-full py-2 border border-dashed border-zinc-800 rounded-xl text-[10px] text-zinc-500 hover:text-white hover:border-white/30 transition-all flex items-center justify-center gap-2"
                    >
                      <Plus className="w-3 h-3" /> Add Skill
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'home' && (
          <div className="space-y-8 max-w-4xl">
            <div className="flex justify-between items-center">
              <p className="text-zinc-400 text-sm">Customize the hero section and landing page content.</p>
              <button 
                onClick={() => onUpdate({ ...data, homeConfig: homeDraft })}
                className="flex items-center gap-2 px-6 py-2 bg-white text-black rounded-xl font-black text-xs uppercase tracking-widest"
              >
                <Save className="w-4 h-4" /> Save Home Page
              </button>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 space-y-8">
              <h3 className="text-xl font-bold text-white border-b border-zinc-800 pb-4">Hero Section</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 uppercase font-bold">Hero Title</label>
                  <input 
                    type="text" 
                    value={homeDraft.heroTitle} 
                    onChange={e => setHomeDraft({...homeDraft, heroTitle: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:border-white/50 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-zinc-500 uppercase font-bold">Hero Subtitle</label>
                  <input 
                    type="text" 
                    value={homeDraft.heroSubtitle} 
                    onChange={e => setHomeDraft({...homeDraft, heroSubtitle: e.target.value})}
                    className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:border-white/50 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase font-bold">Hero Summary</label>
                <textarea 
                  rows={3}
                  value={homeDraft.heroSummary} 
                  onChange={e => setHomeDraft({...homeDraft, heroSummary: e.target.value})}
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:border-white/50 outline-none resize-none"
                />
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 space-y-8">
              <h3 className="text-xl font-bold text-white border-b border-zinc-800 pb-4">Overview Section</h3>
              
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase font-bold">Overview Title</label>
                <input 
                  type="text" 
                  value={homeDraft.overviewTitle} 
                  onChange={e => setHomeDraft({...homeDraft, overviewTitle: e.target.value})}
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:border-white/50 outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase font-bold">Overview Summary</label>
                <textarea 
                  rows={4}
                  value={homeDraft.overviewSummary} 
                  onChange={e => setHomeDraft({...homeDraft, overviewSummary: e.target.value})}
                  className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-xl text-white focus:border-white/50 outline-none resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-zinc-500 uppercase font-bold">Overview Image</label>
                <div className="flex gap-4 items-center">
                  <div className="w-32 aspect-square bg-black rounded-lg border border-zinc-800 overflow-hidden">
                    {homeDraft.overviewImage ? (
                      <img src={homeDraft.overviewImage} className="w-full h-full object-cover" alt="" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-800">
                        <ImageIcon className="w-6 h-6" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 flex gap-2">
                    <input 
                      type="text" 
                      value={homeDraft.overviewImage || ''}
                      onChange={e => setHomeDraft({...homeDraft, overviewImage: e.target.value})}
                      className="flex-1 px-3 py-2 bg-black border border-zinc-800 rounded-lg text-[10px] text-zinc-300 outline-none focus:border-white/50"
                      placeholder="Image URL..."
                    />
                    <button 
                      onClick={() => { setUploadConfig({ id: 'home', type: 'home_overview' }); fileInputRef.current?.click(); }}
                      className="p-2 bg-zinc-800 rounded-lg hover:text-white transition-colors"
                    >
                      <Upload className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <input 
        type="file" 
        accept={uploadConfig?.type === 'image' || uploadConfig?.type === 'home_hero' || uploadConfig?.type === 'home_overview' ? 'image/*' : uploadConfig?.type === 'resume' ? '.pdf' : 'video/*'}
        ref={fileInputRef} 
        className="hidden" 
        onChange={handleFileUpload}
      />
    </div>
  );
};

export default AdminDashboard;
