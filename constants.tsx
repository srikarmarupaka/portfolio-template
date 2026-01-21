import React from 'react';
import { Shield, Bug, Search, Zap, Code } from 'lucide-react';
import { Project, StatItem } from './types';

export const PROJECTS: Project[] = [
  {
    id: '0x01',
    title: 'Financial Sector: Multi-Cloud VAPT',
    category: 'VAPT',
    year: '2023',
    threatLevel: 'Critical',
    description: 'Conducted a deep-dive offensive security audit for a cross-border remittance engine.',
    challenge: 'The architecture utilized a complex multi-cloud setup with proprietary crypto-algorithms. Standard scanners failed to map the internal RPC calls and custom authentication tokens.',
    approach: 'Performed reverse engineering on the mobile client to extract API communication protocols. Used custom fuzzers to identify memory corruption in the transaction validator service.',
    impact: [
      'Discovered 3 critical remote code execution (RCE) vectors.',
      'Mitigated unauthorized data exfiltration affecting 1.2M users.',
      'Secured $4M in daily transaction volume against replay attacks.'
    ],
    tools: ['Burp Suite Pro', 'Frida', 'Ghidra', 'Python', 'Nmap']
  },
  {
    id: '0x02',
    title: 'Secured CI/CD Pipeline Factory',
    category: 'DevSecOps',
    year: '2023',
    threatLevel: 'High',
    description: 'Architecting a "Zero-Trust" deployment pipeline for a high-security government contractor.',
    challenge: 'Developers were bypassing security gates due to high false-positives in standard SAST tools, leading to credential leakage in production images.',
    approach: 'Integrated pre-commit hooks for secret detection and implemented dynamic container scanning during runtime. Created custom SonarQube rules to catch domain-specific logic flaws.',
    impact: [
      'Eliminated manual security review bottlenecks by 60%.',
      'Hardened 450+ microservices using automated distroless image conversion.',
      'Achieved 100% compliance with NIST 800-53 security controls.'
    ],
    tools: ['Trivy', 'HashiCorp Vault', 'Jenkins', 'Snyk', 'Docker']
  },
  {
    id: '0x03',
    title: 'Hardened Kubernetes for Fintech',
    category: 'Hardening',
    year: '2022',
    threatLevel: 'High',
    description: 'Infrastructure hardening for a massive e-wallet backend running on AWS EKS.',
    challenge: 'The cluster was vulnerable to lateral movement due to flat networking and over-privileged service accounts.',
    approach: 'Deployed Istio for mTLS and fine-grained service-to-service authorization. Implemented OPA (Open Policy Agent) to enforce infrastructure-as-code security standards.',
    impact: [
      'Blocked 99% of lateral movement attempts in simulated Red Team exercises.',
      'Hardened cluster configuration to CIS Benchmark level 2.',
      'Reduced management overhead for security policies by 40%.'
    ],
    tools: ['Istio', 'OPA Gatekeeper', 'Kube-Armor', 'Terraform']
  },
  {
    id: '0x04',
    title: 'Static Analysis of Core Banking',
    category: 'SAST',
    year: '2022',
    threatLevel: 'Medium',
    description: 'Vulnerability research and code auditing for a legacy monolithic banking system migrating to Java 17.',
    challenge: 'Millions of lines of legacy code with undocumented dependencies and high technical debt.',
    approach: 'Utilized semantic code search tools to map data flow from untrusted sources to sensitive sinks (SQL, FileSystem).',
    impact: [
      'Identified and patched 45 SQL injection points.',
      'Replaced 12 deprecated libraries with known high-severity CVEs.',
      'Trained core development team on secure coding practices.'
    ],
    tools: ['Checkmarx', 'Semgrep', 'Java/Spring', 'SonarCloud']
  }
];

export const STATS = (count: number): StatItem[] => [
  { label: 'Network Audits', value: 48, suffix: '+', icon: <Search className="w-5 h-5" /> },
  { label: 'Vulns Patched', value: 312, suffix: '+', icon: <Bug className="w-5 h-5" /> },
  { label: 'System Hardening', value: 100, suffix: '%', icon: <Shield className="w-5 h-5" /> },
  { label: 'Lines of Code Audited', value: count, suffix: 'M+', icon: <Code className="w-5 h-5" /> },
];
