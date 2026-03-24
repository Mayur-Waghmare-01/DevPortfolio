
import React from 'react';
import { PortfolioData } from '../types';
import { Briefcase, GraduationCap, Download, MapPin, Calendar } from 'lucide-react';
import SkillCard from '../components/SkillCard';

interface ResumeProps {
  data: PortfolioData;
}

const Resume: React.FC<ResumeProps> = ({ data }) => {
  return (
    <div className="pt-24 pb-12 px-4 max-w-5xl mx-auto space-y-20">
      {/* Header / Download */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-zinc-800 pb-12">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Resume</h1>
          <p className="text-zinc-400">Professional experience and technical background.</p>
        </div>
        <a 
          href={data.resumeUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          download="Mayur_Waghmare_Resume.pdf"
          className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-xl font-bold hover:bg-zinc-200 transition-all active:scale-95"
        >
          <Download className="w-4 h-4" />
          Download PDF
        </a>
      </div>

      {/* Experience Section */}
      <section>
        <div className="flex items-center gap-3 mb-10">
          <div className="p-2 bg-white/10 rounded-lg">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Work Experience</h2>
        </div>

        <div className="space-y-12">
          {data.experience.map((exp) => (
            <div key={exp.id} className="relative pl-8 border-l border-zinc-800 hover:border-white/50 transition-colors">
              <div className="absolute -left-[5px] top-0 w-[9px] h-[9px] bg-black border-2 border-white rounded-full" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <p className="text-zinc-300 font-medium">{exp.company}</p>
                </div>
                <div className="flex flex-col md:items-end text-sm text-zinc-500">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {exp.period}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {exp.location}</span>
                </div>
              </div>

              <ul className="space-y-3">
                {exp.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3 text-zinc-400 leading-relaxed">
                    <div className="mt-2 w-1.5 h-1.5 bg-zinc-700 rounded-full flex-shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section>
        <div className="flex items-center gap-3 mb-10">
          <div className="p-2 bg-white/10 rounded-lg">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white">Education</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.education.map((edu, i) => (
            <div key={i} className="bg-zinc-800/30 border border-zinc-800 p-6 rounded-2xl">
              <span className="text-xs font-mono text-zinc-400 mb-2 block">{edu.period}</span>
              <h3 className="text-lg font-bold text-white mb-1">{edu.degree}</h3>
              <p className="text-zinc-400 mb-4">{edu.institution}</p>
              <div className="inline-block px-3 py-1 bg-black rounded-lg border border-zinc-800 text-sm font-bold text-white">
                Grade: {edu.grade}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section>
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-white mb-2">Technical Arsenal</h2>
          <p className="text-zinc-500">Core competencies and tools.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.skills.map((category, idx) => (
            <SkillCard key={idx} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Resume;
