
import React from 'react';
import { SkillCategory } from '../types';

interface SkillCardProps {
  category: SkillCategory;
}

const SkillCard: React.FC<SkillCardProps> = ({ category }) => {
  return (
    <div className="bg-zinc-800/50 border border-zinc-800 p-6 rounded-2xl hover:border-white/50 transition-all group">
      <h3 className="text-white font-bold mb-6 flex items-center gap-2">
        <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
        {category.name}
      </h3>
      <div className="space-y-6">
        {category.skills.map((skill, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-sm font-bold text-white">{skill.name}</span>
              <span className="text-[10px] font-mono text-zinc-400">{skill.proficiency}%</span>
            </div>
            <div className="h-1.5 w-full bg-black rounded-full overflow-hidden border border-zinc-800">
              <div 
                className="h-full bg-white rounded-full transition-all duration-1000 group-hover:shadow-[0_0_8px_rgba(255,255,255,0.4)]" 
                style={{ width: `${skill.proficiency}%` }}
              />
            </div>
            {skill.description && (
              <p className="text-[10px] text-zinc-500 leading-relaxed italic">
                {skill.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillCard;
