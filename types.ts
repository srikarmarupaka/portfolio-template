
import React from 'react';

export interface Project {
  id: string;
  title: string;
  category: 'VAPT' | 'SAST' | 'Hardening' | 'DevSecOps';
  description: string;
  challenge: string;
  approach: string;
  impact: string[];
  tools: string[];
  year: string;
  threatLevel: 'Critical' | 'High' | 'Medium';
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  icon: React.ReactNode;
}
