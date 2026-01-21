import React from 'react';
import { Project } from '../types';
import { Terminal, Shield, Eye, Lock, Zap, ArrowRight, Binary } from 'lucide-react';

interface Props {
  project: Project;
  onViewCaseStudy: (project: Project) => void;
}

const ProjectCard: React.FC<Props> = ({ project, onViewCaseStudy }) => {
  const getSeverityColor = (level: string) => {
    switch(level) {
      case 'Critical': return 'text-red-500 border-red-900 bg-red-950/20';
      case 'High': return 'text-orange-500 border-orange-900 bg-orange-950/20';
      default: return 'text-emerald-500 border-emerald-900 bg-emerald-950/20';
    }
  };

  return (
    <div className="group relative bg-black/80 border border-emerald-900/50 p-6 font-mono transition-all duration-300 hover:border-emerald-400 overflow-hidden cyber-border">
      {/* HUD-style corners */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-emerald-500"></div>
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-emerald-500"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-emerald-500"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-emerald-500"></div>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Binary size={14} className="text-emerald-500" />
          <span className="text-[10px] uppercase tracking-tighter opacity-70">LOG_ID_{project.id}</span>
        </div>
        <div className={`text-[10px] px-2 py-0.5 border font-bold ${getSeverityColor(project.threatLevel)}`}>
          {project.threatLevel.toUpperCase()}
        </div>
      </div>

      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
        > {project.title.toUpperCase()}
      </h3>
      
      <p className="text-emerald-700 text-xs mb-6 leading-relaxed line-clamp-2 italic">
        // {project.description}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6 border-y border-emerald-900/30 py-4 bg-emerald-950/5">
        <div>
          <span className="block text-[8px] text-emerald-800 uppercase mb-1">Status</span>
          <span className="text-[10px] text-emerald-400 font-bold">[ SECURED ]</span>
        </div>
        <div>
          <span className="block text-[8px] text-emerald-800 uppercase mb-1">Vector</span>
          <span className="text-[10px] text-emerald-400 font-bold">{project.category}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex space-x-2">
          {project.tools.slice(0, 2).map((t, i) => (
            <span key={i} className="text-[8px] bg-emerald-950/50 text-emerald-600 px-1 border border-emerald-900">
              {t}
            </span>
          ))}
        </div>
        
        <button 
          onClick={() => onViewCaseStudy(project)}
          className="flex items-center space-x-1 text-xs font-bold text-emerald-400 hover:text-white transition-all group/btn"
        >
          <span>EXAMINE_LOG</span>
          <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;