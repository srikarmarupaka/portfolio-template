import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Terminal, 
  Github, 
  Linkedin, 
  Mail, 
  Lock,
  Cpu,
  Binary,
  Radio,
  ChevronRight,
  Monitor,
  Activity,
  Code2,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';
import VisitorCounter from './components/VisitorCounter.tsx';
import ProjectCard from './components/ProjectCard.tsx';
import CaseStudyModal from './components/CaseStudyModal.tsx';
import { PROJECTS, STATS } from './constants.tsx';
import { Project } from './types.ts';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'VAPT' | 'SAST' | 'Hardening' | 'DevSecOps'>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [consoleLog, setConsoleLog] = useState<string[]>([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    // Initial boot sequence
    const logs = [
      "> INITIATING_SYSTEM_BOOT...",
      "> LOADING_CORE_BIOS_ANYA_SHARMA...",
      "> ENCRYPTING_SESSION_DATA...",
      "> NODE_LOCATION: IIT_PATNA",
      "> CONNECTION_STABLE.",
      "> READY."
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i < logs.length) {
        setConsoleLog(prev => [...prev, logs[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 400);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const filteredProjects = activeTab === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeTab);

  return (
    <div className="min-h-screen bg-[#000505] font-mono selection:bg-emerald-500/30 selection:text-emerald-400">
      
      {/* HUD Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-black/90 border-emerald-500 py-3' : 'bg-transparent border-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center space-x-2 group cursor-pointer">
            <Shield className="text-emerald-500 animate-pulse group-hover:text-emerald-300" size={20} />
            <span className="text-lg font-bold tracking-[0.2em] text-emerald-500 uppercase">
              ANYA_SEC<span className="opacity-30">.v2.5</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 text-[10px] font-bold text-emerald-800 uppercase tracking-widest">
            <a href="#archives" className="hover:text-emerald-400 transition-colors">[ ARCHIVES ]</a>
            <a href="#bios" className="hover:text-emerald-400 transition-colors">[ CORE_BIOS ]</a>
            <a href="#uplink" className="hover:text-emerald-400 transition-colors">[ UPLINK ]</a>
          </div>

          <VisitorCounter />
        </div>
      </nav>

      {/* Hero / Boot Sequence Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 relative z-10">
            <div className="mb-6 inline-flex items-center space-x-2 text-[10px] bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 text-emerald-500 uppercase font-bold tracking-widest">
              <Radio size={12} className="animate-pulse" />
              <span>Broadcast_Signal: ACTIVE</span>
            </div>
            
            <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-8 leading-tight">
              ENGINEERING <br />
              <span className="text-emerald-500 glitch-text" data-text="RESILIENCE.">RESILIENCE.</span>
            </h1>
            
            <p className="text-emerald-700 max-w-xl mb-10 leading-relaxed text-sm">
              <span className="text-emerald-400 font-bold">> IDENTITY:</span> ANYA SHARMA<br />
              <span className="text-emerald-400 font-bold">> STATUS:</span> MS_RESEARCHER @ IIT_PATNA<br />
              <span className="text-emerald-400 font-bold">> FOCUS:</span> INFRASTRUCTURE_HARDENING // VAPT
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#archives" className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-8 py-4 rounded-sm transition-all shadow-[0_0_20px_rgba(0,255,65,0.4)] flex items-center group uppercase text-xs">
                Access_Breach_Logs
                <Binary size={18} className="ml-2" />
              </a>
              <div className="flex space-x-2">
                <a href="#" className="p-4 border border-emerald-900 text-emerald-500 hover:bg-emerald-500/10 hover:border-emerald-500 transition-all"><Github size={18} /></a>
                <a href="#" className="p-4 border border-emerald-900 text-emerald-500 hover:bg-emerald-500/10 hover:border-emerald-500 transition-all"><Linkedin size={18} /></a>
              </div>
            </div>

            <div className="bg-emerald-950/10 border-l-4 border-emerald-500 p-4 font-mono text-[10px] text-emerald-600/80 max-w-md">
              {consoleLog.map((log, i) => (
                <div key={i} className="mb-1">{log}</div>
              ))}
              <div className="animate-pulse">_</div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative bg-black border border-emerald-500/30 p-8 cyber-border">
              <div className="flex items-center justify-between mb-8 border-b border-emerald-900 pb-4">
                <div className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest flex items-center gap-2">
                  <Activity size={14} /> Node_Metrics.sh
                </div>
                <div className="flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-emerald-500" />
                  <div className="w-1.5 h-1.5 bg-emerald-500 animate-ping" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {STATS(18).map((stat, i) => (
                  <div key={i} className="bg-emerald-950/5 p-4 border border-emerald-900/50 hover:border-emerald-500 transition-colors">
                    <div className="text-emerald-500 mb-2 opacity-50">{stat.icon}</div>
                    <div className="text-xl font-bold text-white mb-1 tabular-nums">
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="text-[8px] text-emerald-700 uppercase tracking-widest font-bold">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-emerald-900/50 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] text-emerald-800 uppercase font-bold">Network_Integrity</span>
                  <span className="text-[9px] text-emerald-500">100% SECURE</span>
                </div>
                <div className="h-1 bg-emerald-950 w-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-full animate-[pulse_2s_infinite]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Breach Logs Section */}
      <section id="archives" className="py-24 px-6 border-y border-emerald-900/30 bg-emerald-950/5 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <div className="text-emerald-800 font-bold text-[10px] mb-4 tracking-[0.4em] uppercase">// OPERATIVE_STREAMS</div>
              <h2 className="text-3xl font-bold text-white tracking-tight">OP_ARCHIVES: BREACH_LOGS</h2>
            </div>
            
            <div className="flex flex-wrap gap-1 bg-black/50 p-1 border border-emerald-900">
              {(['all', 'VAPT', 'SAST', 'Hardening', 'DevSecOps'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-[10px] font-bold uppercase transition-all ${activeTab === tab ? 'bg-emerald-500 text-black shadow-[0_0_15px_rgba(0,255,65,0.3)]' : 'text-emerald-800 hover:text-emerald-400'}`}
                >
                  {tab === 'all' ? 'FULL_LOG' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onViewCaseStudy={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Core Bios / Timeline */}
      <section id="bios" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
          <div>
            <div className="text-emerald-800 font-bold text-[10px] mb-4 tracking-[0.4em] uppercase">// IDENTITY_MODULE</div>
            <h2 className="text-3xl font-bold text-white mb-12">CORE_BIOS: TIMELINE</h2>
            
            <div className="space-y-12">
              {[
                { date: '2023_PRES', title: 'SECURITY_RESEARCHER', org: 'IIT_PATNA', desc: 'Executing advanced MS research on automated vulnerability enumeration and autonomous defensive response strategies.' },
                { date: '2021_2023', title: 'SEC_ENGINEER_JR', org: 'STEALTH_OPS', desc: 'Managed cloud infrastructure security, performing automated scans and manual audits for Fintech startups.' },
                { date: '2020_2021', title: 'CYBER_OPS_INT', org: 'DEFENSE_TECH', desc: 'Log analysis, SIEM monitoring, and basic network penetration testing assistance.' }
              ].map((item, idx) => (
                <div key={idx} className="relative pl-10 border-l border-emerald-900 group">
                  <div className="absolute top-0 left-[-4px] w-2 h-2 bg-emerald-500 group-hover:scale-150 transition-all duration-300" />
                  <span className="text-[10px] text-emerald-500 mb-2 block tracking-widest font-bold">{item.date}</span>
                  <h3 className="text-lg font-bold text-white mb-1 tracking-tight">{item.title}</h3>
                  <div className="text-[10px] font-bold text-emerald-800 mb-3">{item.org}</div>
                  <p className="text-emerald-700 text-xs leading-relaxed italic">// {item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-12">
            <div>
              <div className="text-emerald-800 font-bold text-[10px] mb-4 tracking-[0.4em] uppercase">// TACTICAL_ASSETS</div>
              <h2 className="text-3xl font-bold text-white mb-10">PROFICIENCY_METRICS</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: 'OFFENSIVE_SEC', level: '95%' },
                  { title: 'CODE_AUDIT', level: '90%' },
                  { title: 'K8S_HARDENING', level: '88%' },
                  { title: 'DEVSECOPS', level: '92%' },
                ].map((skill, idx) => (
                  <div key={idx} className="p-4 border border-emerald-900 bg-emerald-950/5 hover:border-emerald-500 transition-colors">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-bold text-emerald-400">{skill.title}</span>
                      <span className="text-[8px] text-emerald-800">{skill.level}</span>
                    </div>
                    <div className="h-0.5 bg-emerald-950 w-full overflow-hidden">
                      <div className="h-full bg-emerald-500 shadow-[0_0_8px_rgba(0,255,65,0.8)]" style={{width: skill.level}} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-emerald-500/20 bg-emerald-950/10 p-8 flex items-start space-x-4 cyber-border">
              <Cpu className="text-emerald-500 shrink-0" size={24} />
              <div>
                <h4 className="text-xs font-bold text-emerald-400 uppercase mb-2">Ongoing_Research</h4>
                <p className="text-[11px] text-emerald-700 leading-relaxed font-bold italic">
                  "RESEARCHING: Autonomous vulnerability discovery in distributed systems and behavioral heuristics for API security at IIT Patna."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Uplink Section */}
      <section id="uplink" className="py-32 px-6 border-t border-emerald-900/30">
        <div className="max-w-4xl mx-auto">
          <div className="border border-emerald-500 p-12 relative bg-black/80 shadow-[0_0_40px_rgba(0,255,65,0.2)] text-center cyber-border">
            <h2 className="text-4xl font-extrabold text-white mb-6 tracking-tighter uppercase">Establish_Uplink</h2>
            <p className="text-emerald-800 text-sm mb-12 max-w-xl mx-auto font-bold uppercase italic">
              Encrypted channel initialized. Communications are monitored for security.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="mailto:contact@anyasharma.sec" className="w-full sm:w-auto px-10 py-4 bg-emerald-500 text-black font-extrabold text-xs uppercase hover:bg-white transition-all shadow-[0_0_15px_rgba(0,255,65,0.3)]">
                Send_Secure_Email
              </a>
              <a href="#" className="w-full sm:w-auto px-10 py-4 border border-emerald-500 text-emerald-500 font-extrabold text-xs uppercase hover:bg-emerald-500 hover:text-black transition-all">
                LinkedIn_Handshake
              </a>
            </div>
            
            <div className="mt-12 text-[8px] text-emerald-900 uppercase font-bold tracking-[0.5em] animate-pulse">
              UPLINK_STABLE // SECURE_SOCKET_LAYER_V3.1
            </div>
          </div>
        </div>
      </section>

      {/* Terminal Footer */}
      <footer className="py-12 border-t border-emerald-950 px-6 bg-[#000505]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-[8px] font-bold text-emerald-900 uppercase tracking-widest gap-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck size={12} className="text-emerald-900" />
            <span>AUTHENTICATED_ACCESS_ANYA_SHARMA</span>
          </div>
          
          <div>// © 2024 ANYA.SEC // MISSION_CRITICAL_INFRASTRUCTURE //</div>

          <div className="flex space-x-6">
            <span className="flex items-center gap-1"><Globe size={10} /> NODE: IIT_PATNA</span>
            <span className="text-emerald-500">SIGNAL: 100%</span>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      {selectedProject && (
        <CaseStudyModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </div>
  );
};

export default App;