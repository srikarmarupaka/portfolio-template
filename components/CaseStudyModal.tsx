import React from 'react';
import { Project } from '../types';
import { X, Terminal, Cpu, ShieldAlert, Activity, ChevronRight, Binary } from 'lucide-react';

interface Props {
  project: Project;
  onClose: () => void;
}

const CaseStudyModal: React.FC<Props> = ({ project, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-6 font-mono">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative w-full max-w-5xl max-h-[95vh] bg-black border border-emerald-500 rounded-sm overflow-hidden flex flex-col shadow-[0_0_50px_rgba(0,255,65,0.3)]">
        {/* Terminal Header */}
        <div className="flex items-center justify-between p-3 bg-emerald-950/40 border-b border-emerald-500">
          <div className="flex items-center space-x-3">
            <div className="flex space-x-1.5 mr-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </div>
            <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">
              DECRYPTED_ARCHIVE://{project.title.replace(/\s+/g, '_')}
            </span>
          </div>
          <button onClick={onClose} className="text-emerald-500 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-10 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Left Rail - Metadata */}
            <div className="lg:col-span-1 space-y-6">
              <div className="border border-emerald-900/50 p-4 bg-emerald-950/10">
                <h4 className="text-[10px] text-emerald-500 mb-4 uppercase font-bold tracking-tighter border-b border-emerald-900 pb-2">System Meta</h4>
                <div className="space-y-4 text-[10px]">
                  <div>
                    <span className="text-emerald-800 block uppercase mb-1">Object_Class</span>
                    <span className="text-emerald-300">{project.category}</span>
                  </div>
                  <div>
                    <span className="text-emerald-800 block uppercase mb-1">Threat_Level</span>
                    <span className={`font-bold ${project.threatLevel === 'Critical' ? 'text-red-500' : 'text-emerald-400'}`}>
                      {project.threatLevel.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <span className="text-emerald-800 block uppercase mb-1">Year_Stamp</span>
                    <span className="text-emerald-300">{project.year}</span>
                  </div>
                </div>
              </div>

              <div className="border border-emerald-900/50 p-4 bg-emerald-950/10">
                <h4 className="text-[10px] text-emerald-500 mb-4 uppercase font-bold tracking-tighter border-b border-emerald-900 pb-2">Tools_Utilized</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((t, i) => (
                    <span key={i} className="text-[9px] border border-emerald-800 px-1 py-0.5 text-emerald-600 bg-black">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Rail - Intelligence Report */}
            <div className="lg:col-span-3 space-y-8">
              <section>
                <div className="flex items-center space-x-2 text-emerald-500 mb-4 border-b border-emerald-900 pb-2">
                  <ShieldAlert size={16} />
                  <h3 className="text-xs font-bold uppercase tracking-widest">The Challenge</h3>
                </div>
                <div className="text-emerald-200 text-sm leading-relaxed p-4 bg-emerald-950/20 border-l-2 border-emerald-500">
                  <span className="text-emerald-800 mr-2">root@anya_sec:~#</span> {project.challenge}
                </div>
              </section>

              <section>
                <div className="flex items-center space-x-2 text-emerald-500 mb-4 border-b border-emerald-900 pb-2">
                  <Activity size={16} />
                  <h3 className="text-xs font-bold uppercase tracking-widest">Tactical Approach</h3>
                </div>
                <p className="text-emerald-400 text-sm leading-relaxed whitespace-pre-line border-l border-emerald-900/50 pl-4">
                  {project.approach}
                </p>
              </section>

              <section>
                <div className="flex items-center space-x-2 text-emerald-500 mb-4 border-b border-emerald-900 pb-2">
                  <Cpu size={16} />
                  <h3 className="text-xs font-bold uppercase tracking-widest">Engagement Impact</h3>
                </div>
                <div className="grid gap-3">
                  {project.impact.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3 text-xs p-3 border border-emerald-900/50 group hover:border-emerald-500 transition-colors bg-emerald-950/5">
                      <ChevronRight size={14} className="text-emerald-500 shrink-0" />
                      <span className="text-emerald-300">{item}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Console Footer */}
        <div className="p-4 bg-black border-t border-emerald-500 flex items-center justify-between">
          <div className="flex space-x-4 text-[9px] text-emerald-800 font-bold uppercase tracking-tighter animate-pulse">
            <span>[ SYSTEM_READY ]</span>
            <span>[ ENCRYPTION_ACTIVE ]</span>
            <span>[ SESSION_DECRYPTED ]</span>
          </div>
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-emerald-500 hover:bg-white text-black font-bold uppercase text-xs transition-all"
          >
            TERMINATE_SESSION
          </button>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyModal;