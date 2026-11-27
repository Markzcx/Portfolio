import { useState, useEffect, useRef, ReactNode } from 'react'

// ─── Direct Paths from Public Folder (No more imports!) ──────────────────────────
export const resumePdf = '/resume.pdf' 
export const profilePic = '/profile.png'
export const volunteerPic1 = '/DICT2.jpg'
export const projectPic = '/cons.png'
export const odcLogo = '/onedoc.jpg' 
export const dictLogo = '/dictlogo.png' 
export const ciscoLogo = '/cisco.jpg'
export const portLogo = '/PORTLOGO.png'

// Project Images
export const ccna1 = '/CCNA1.png'
export const ccna2 = '/CCNA2.png'
export const ccna3 = '/CCNA3.png'
export const ccna4 = '/CCNA4.png'
export const ccna5 = '/CCNA5.png'
export const ccna6 = '/CCNA6.png'
export const ccnaSim = '/ccna_sim.png'
export const omadaPic = '/omadapic.png'
export const ad1 = '/ad1.png'
export const ad2 = '/ad2.png'
export const ad3 = '/ad3.png'
export const dict1 = '/DICT1.jpg'
export const dict2 = '/DICT2.jpg'
export const monitor1 = '/monitor1.png'
export const monitor2 = '/monitor2.png'
export const monitor3 = '/monitor3.png'
export const monitor4 = '/monitor4.png'
export const monitor5 = '/monitor5.png'

// ─── Data ────────────────────────────────────────────────────────────────────
// (Wala ka nang babaguhin sa ibaba nito, tuloy-tuloy na 'yan sa NAV_LINKS, etc.)

export const NAV_LINKS = ['About', 'Experience', 'Projects', 'Skills', 'Certifications', 'Contact']

export const EXPERIENCE = [
  {
    company: 'One Document Corporation',
    logo: odcLogo,
    role: 'IT Helpdesk Support — Multi-site / MSP',
    period: 'Nov 2024 – Present',
    type: 'Full-time',
    entries: [
      {
        client: 'JKQ Hospital',
        tag: 'Healthcare · 24/7 Operations',
        bullets: [
          'Delivered 24/7 Level 1 & Level 2 IT support in a hospital environment, troubleshooting, repairing, and upgrading desktops, operating systems, printers, and IP phones.',
          'Managed Active Directory tasks including user provisioning, password resets, onboarding/offboarding, and access control.',
          'Used SQL (SQL Server Management Studio) to correct and modify data through the back end of BizBox hospital applications (HIS, PIS, FMS, MMS).',
          'Managed incidents and service requests through OS Ticket while troubleshooting LAN/WAN issues and maintaining strict SLA compliance.',
          'Supported data-center operations including rack-and-stack, structured cabling, and server and network-switch deployment.',
        ],
      },
      {
        client: 'BlueSky Theme Park & Event Center',
        tag: 'Hospitality · Network & POS',
        bullets: [
          'Acted as Network Administrator for a TP-Link Omada enterprise network, continuously configuring and maintaining switch ports, VLANs, ACL policies, WireGuard VPN, firewall rules, SSIDs, and MAC-address whitelist groups to keep POS, server, employee, and guest networks segmented and reliable.',
          'Installed and configured network devices including switches, routers, and wireless access points (WAPs).',
          'Built and deployed a Zabbix-like monitoring system: Python agents on POS units and servers plus SNMP polling of network devices, logged to SQLite and shown on a live web dashboard with Discord alerts for high resource use, lost connections, and unresponsive devices.',
          'Provided technical support for POS systems, desktops, Microsoft products, and peripherals such as cash drawers and receipt printers, covering installation, configuration, troubleshooting, and preventive maintenance.',
        ],
      },
      {
        client: 'National Electrification Administration - Main Office (NEA)',
        tag: 'Government · Infrastructure Deployment',
        bullets: [
          'Set up and configured 60 workstations for deployment to NEA branches nationwide.',
          'Developed a PowerShell automation script to streamline required application installation and Hyper-V-hosted Ubuntu server configuration.',
          'Tested all 60 workstations for compatibility with applications and websites built by the development team, verifying real-time data transmission to the NEA Command Center in Quezon City.',
        ],
      },
      {
        client: 'Alcala LGU & Local Government Offices',
        tag: 'Government · HRIS Deployment',
        bullets: [
          'Led hardware deployment and database integration of biometric HRIS systems across Municipal Hall, DSWD, RHU, and DA offices.',
          'Conducted formal system operation and data management training for LGU Human Resources staff.',
          'Managed end-to-end device installation, configuration, and network connectivity for all deployed biometric units.',
        ],
      },
      {
        client: 'Angkong Noodle House',
        tag: 'Retail · CCTV & POS',
        bullets: [
          'Provided CCTV deployment recommendations during project planning and site assessment.',
          'Installed and configured Hikvision cameras and NVR systems for full-site monitoring and security operations.',
          'Deployed and configured POS devices, ensuring proper network connectivity and system functionality.',
        ],
      },
    ],
  },
  {
    company: 'DICT Pangasinan',
    logo: dictLogo,
    role: 'IT Support & Network Engineer Assistant',
    period: 'Oct 2023 – Feb 2024',
    type: 'Internship',
    entries: [
      {
        client: 'Department of Information and Communications Technology',
        tag: 'Government · Network Infrastructure',
        bullets: [
          'Delivered technical support across government offices, endpoint troubleshooting, connectivity diagnostics, and hardware replacements.',
          'Assisted in installation, configuration, and readiness validation of VSAT satellite equipment for the national Free Wi-Fi 4All initiative.',
          'Conducted remote technical orientations for stakeholders on VSAT system operations and maintenance.',
          'Performed network infrastructure diagnostics and optimization across deployed public-sector sites.',
          'Created detailed technical documentation for all deployments and support interventions.',
        ],
      },
    ],
  },
]

export const SKILL_GROUPS = [
  {
    label: 'Networking & Security',
    color: 'blue',
    skills: [
      'LAN/WAN', 'VLANs & Segmentation', 'ACLs & Firewall Rules',
      'WireGuard VPN', 'TCP/IP, DNS & DHCP', 'Switch & AP Setup',
      'Structured Cabling', 'Wireless Deployment', 'VSAT Infrastructure',
    ],
  },
  {
    label: 'Systems & Virtualization',
    color: 'violet',
    skills: [
      'Active Directory', 'Windows Server', 'Hyper-V',
      'VMware vSphere', 'Ubuntu Server', 'SQL Server (SSMS)',
      'User Onboarding / Offboarding',
    ],
  },
  {
    label: 'Monitoring & Operations',
    color: 'teal',
    skills: [
      'Zabbix', 'SNMP / SNMPv3', 'Custom Python Monitoring',
      'Wireshark', 'OS Ticket', 'Level 1 & 2 Helpdesk',
      'Incident & SLA Management', 'Root Cause Analysis',
    ],
  },
  {
    label: 'Automation, AI & Support',
    color: 'amber',
    skills: [
      'PowerShell', 'Python', 'SQLite',
      'AI Agents (Claude, Codex, Antigravity, Hermes)',
      'POS & Peripherals', 'IP Phones & Printers',
      'Remote Support (AnyDesk)', 'Technical Documentation',
    ],
  },
]

export const PROJECTS = [
  {
    title: 'CCNA 200-301 Desktop Simulator',
    description: 'A fully functional desktop application developed in Python (Tkinter & ttkbootstrap) designed to help aspiring network engineers prepare for the Cisco CCNA 200-301 exam. It features a dynamically generated quiz system with 150+ verified questions across all 6 core CCNA topics, real-time grading, anti-cheat validation, history tracking via SQLite, and detailed rationales for every answer.',
    tags: ['Python', 'Tkinter', 'SQLite', 'PyInstaller', 'Antigravity Gemini', 'Desktop App'],
    size: 'large',
    icon: '💻',
    images: [ccna1, ccna2, ccna3, ccna4, ccna5, ccna6],
    downloadLink: '/downloads/CCNA_Simulator.zip',
  },

  {
    title: 'Omada Network Deployment',
    description: 'Designed and deployed an enterprise-grade TP-Link Omada network featuring VLAN segmentation, ACL policies, MAC-address filtering, firewall rules, and a WireGuard Remote Access VPN for a live commercial environment.',
    tags: ['TP-Link Omada', 'WireGuard VPN', 'VLAN', 'ACL', 'Firewall Rules', 'MAC Filtering'],
    size: 'large',
    icon: '🌐',
    images: [omadaPic], // Single Image
  },
  {
    title: 'Centralized Network & POS Monitoring Platform',
    description: 'Developed a custom real-time monitoring platform tracking POS terminals, servers, and network devices across a large theme park. Python agents and SNMPv3 collect CPU, RAM, latency, and interface telemetry into SQLite, shown on a live web dashboard with heartbeat status, threshold alerts, Discord notifications, and activity streams for faster root-cause analysis.',
    tags: ['Python', 'SNMPv3', 'SQLite', 'Discord Alerts', 'Codex', 'Claude', 'Dashboard'],
    size: 'large',
    icon: '📊',
    images: [monitor1, monitor2, monitor3, monitor4, monitor5],
  },
  {
    title: 'Active Directory Onboarding Tool',
    description: 'Automated the manual IT onboarding process using PowerShell. The script seamlessly handles AD account creation, group assignments, and access control, reducing human error and deployment time.',
    tags: ['PowerShell', 'Active Directory', 'Automation'],
    size: 'medium',
    icon: '🔐',
    images: [ad1, ad2, ad3], // Multiple Images!
  },
  {
    title: 'Free Wi-Fi 4All (VSAT Deployment)',
    description: 'Executed end-to-end VSAT satellite deployments across 6 geographically challenging sites—including 4 remote mountainous terrains, 1 isolated island community, and an educational facility. Managed complex hardware setup, precise antenna alignment, structured cabling, and rigorous connectivity testing to establish reliable network links in off-grid locations.',
    tags: ['VSAT', 'Satellite', 'Government', 'Field Deployment'],
    size: 'medium',
    icon: '🛰️',
    images: [dict1, dict2], // Multiple Images!
  },
  {
    title: 'Enterprise Networking Lab',
    description: 'Designed and validated a comprehensive enterprise network architecture using simulation tools. Implemented advanced configurations including inter-VLAN routing, DHCP, NAT, ACL policies, and strict switch port security.',
    tags: ['Cisco', 'Packet Tracer', 'VLAN', 'DHCP', 'NAT', 'ACL'],
    size: 'large',
    icon: '🖧',
    images: [projectPic], // Placeholder
  },
  {
    title: 'Field Systems Deployment',
    description: 'End-to-end installation of Hikvision CCTV, NVR systems, biometric HRIS devices, and POS hardware across multi-site government and commercial locations.',
    tags: ['CCTV', 'Hikvision', 'Biometric', 'HRIS', 'POS'],
    size: 'medium',
    icon: '📷',
    images: [projectPic], // Placeholder
  },
]

export const CERTS = [
  { name: 'CCNAv7: Introduction to Networks', issuer: 'Cisco / NetAcad', level: 'Foundation', url: 'https://www.credly.com/badges/954e4408-0456-4ddf-96f2-d40faa6d1934', logo: ciscoLogo },
  { name: 'CCNAv7: Switching, Routing & Wireless Essentials', issuer: 'Cisco / NetAcad', level: 'Core', url: 'https://www.credly.com/badges/208730a4-a854-4559-9e1c-b010f5e366ae', logo: ciscoLogo },
  { name: 'CCNAv7: Enterprise Networking, Security & Automation', issuer: 'Cisco / NetAcad', level: 'Advanced', url: 'https://www.credly.com/badges/02e81d17-b100-459f-80cc-76225f1466f4', logo: ciscoLogo },
  { name: 'Overview of Important Protocols', issuer: 'Coursera', level: 'Supplemental', url: 'https://www.coursera.org/account/accomplishments/verify/0TV1L3BGEM0Z', logo: ciscoLogo  },
  { name: 'Network Management Approaches', issuer: 'Coursera', level: 'Supplemental', url: 'https://www.coursera.org/account/accomplishments/verify/WXKTWUUPPKRQ', logo: ciscoLogo },
  { name: 'Network Architecture Fundamentals', issuer: 'Coursera', level: 'Supplemental', url: 'https://www.coursera.org/account/accomplishments/verify/EPG02N069C5S', logo: ciscoLogo },
]

export const TOOLS = [
  'TP-Link Omada OC300 Controller', 'Cisco & NEC Switch GUIs', 'Windows Server',
  'Active Directory', 'Hyper-V', 'VMware vSphere', 'Ubuntu Server',
  'SQL Server (SSMS)', 'Zabbix', 'Wireshark', 'OS Ticket', 'PowerShell',
  'Python', 'SQLite', 'AnyDesk', 'Hikvision', 'Secure-Link Pro',
  'BizBox (HIS, PIS, FMS, MMS)',
]

// ─── Color maps ───────────────────────────────────────────────────────────────

export const TAG_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  blue:   { bg: 'var(--tag-blue-bg)', text: 'var(--tag-blue-txt)', border: 'var(--tag-blue-border)' },
  violet: { bg: 'var(--tag-violet-bg)', text: 'var(--tag-violet-txt)', border: 'var(--tag-violet-border)' },
  teal:   { bg: 'var(--tag-teal-bg)', text: 'var(--tag-teal-txt)', border: 'var(--tag-teal-border)' },
  amber:  { bg: 'var(--tag-amber-bg)', text: 'var(--tag-amber-txt)', border: 'var(--tag-amber-border)' },
}

export const LEVEL_COLORS: Record<string, { bg: string; text: string }> = {
  Foundation:   { bg: 'var(--tag-blue-bg)', text: 'var(--tag-blue-txt)' },
  Core:         { bg: 'var(--tag-teal-bg)', text: 'var(--tag-teal-txt)' },
  Advanced:     { bg: 'var(--tag-violet-bg)', text: 'var(--tag-violet-txt)' },
  Supplemental: { bg: 'var(--bg-body)', text: 'var(--text-muted)' },
}

// ─── Hooks ────────────────────────────────────────────────────────────────────
