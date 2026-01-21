import React, { useState, useEffect } from 'react';
import { Radio } from 'lucide-react';

const VisitorCounter: React.FC = () => {
  const [visitors, setVisitors] = useState(7702);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisitors(prev => prev + Math.floor(Math.random() * 2));
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center space-x-3 bg-emerald-950/20 px-4 py-2 border border-emerald-500/30 font-mono text-[10px] text-emerald-500">
      <Radio size={12} className="animate-pulse text-emerald-500" />
      <div className="flex flex-col">
        <span className="text-[8px] text-emerald-800 font-bold uppercase leading-none">Net_Traffic</span>
        <span className="font-bold tracking-widest leading-none">{visitors.toLocaleString()} Pkts/s</span>
      </div>
    </div>
  );
};

export default VisitorCounter;