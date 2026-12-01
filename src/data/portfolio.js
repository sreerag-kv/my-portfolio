/**
 * Single source of truth for all portfolio content.
 * Derived from Sreerag Sasikumar's resume.
 */

export const profile = {
  name: 'Sreerag Sasikumar',
  initials: 'SS',
  role: 'Cloud & Infrastructure Engineer',
  secondaryRole: 'IT Support Specialist',
  headline: 'Building reliable systems,\none connection at a time.',
  summary:
    'Cloud computing and IT support professional with a B.Com background and certifications in Cloud Computing and Artificial Intelligence. Hands-on experience across AWS, Microsoft Azure, Windows Server and Linux (RHEL), with a focus on high availability, networking and dependable end-user support.',
  availability: 'Open to Cloud, IT Support & Network Support roles',
  email: 'imsreerag2004@gmail.com',
  phone: '+91 7994248627',
  phoneHref: '+917994248627',
  location: 'Kannur, Kerala, India',
  resumeUrl: '/Sreerag-Sasikumar-Resume.pdf',
  socials: [
    { label: 'LinkedIn', href: '#', icon: 'linkedin', placeholder: true },
    { label: 'GitHub', href: '#', icon: 'github', placeholder: true },
  ],
}

export const stats = [
  { value: '1+', label: 'Years in IT Support', suffix: '' },
  { value: '2', label: 'Flagship Projects', suffix: '' },
  { value: '6', label: 'Core Skill Domains', suffix: '' },
  { value: '1', label: 'Pro Certification', suffix: '' },
]

export const skillGroups = [
  {
    id: 'cloud',
    title: 'Cloud Technologies',
    icon: 'cloud',
    accent: 'blue',
    description: 'Designing and deploying resilient cloud infrastructure.',
    items: ['AWS (EC2, S3)', 'Microsoft Azure', 'VPC & Subnets', 'Auto Scaling', 'Load Balancing', 'RDS MySQL'],
  },
  {
    id: 'networking',
    title: 'Networking & Infrastructure',
    icon: 'network',
    accent: 'cyan',
    description: 'The foundations that keep systems connected.',
    items: ['TCP/IP', 'Subnetting', 'DNS & DHCP', 'Routing & Switching', 'Network Troubleshooting'],
  },
  {
    id: 'windows',
    title: 'Windows Server Admin',
    icon: 'server',
    accent: 'violet',
    description: 'Identity, directory services and web infrastructure.',
    items: ['Active Directory (AD DS)', 'IIS Web Server', 'User & Group Management', 'Domain Configuration'],
  },
  {
    id: 'os',
    title: 'Operating Systems',
    icon: 'monitor',
    accent: 'blue',
    description: 'Comfortable across desktop and server environments.',
    items: ['Windows 10/11', 'Windows Server', 'Linux (RHEL)'],
  },
  {
    id: 'remote',
    title: 'Remote Support',
    icon: 'headset',
    accent: 'cyan',
    description: 'Resolving issues wherever the user is.',
    items: ['Remote Desktop (RDP)', 'AnyDesk', 'Remote Issue Resolution', 'User Support'],
  },
  {
    id: 'hardware',
    title: 'Technical Support & Hardware',
    icon: 'wrench',
    accent: 'violet',
    description: 'Hands-on support from the desk to the datacenter.',
    items: ['Desktop Support', 'System Troubleshooting', 'PC Assembly', 'IT Infrastructure Maintenance'],
  },
]

export const experience = [
  {
    role: 'Desktop Support Engineer',
    company: 'Magnus Data Labs',
    location: 'Kochi, Kerala',
    period: '2025 — 2026',
    employment: 'Full-time',
    summary:
      'Provided end-to-end technical support for end users and internal infrastructure, keeping business operations running with minimal disruption.',
    bullets: [
      'Troubleshot and resolved hardware, software and peripheral device issues, ensuring minimal disruption to business operations.',
      'Installed, configured and maintained desktop computers, laptops, printers and other IT equipment for end users.',
      'Diagnosed and resolved printer-related issues including connectivity, driver installation, paper jams and print queue errors.',
      'Delivered support through remote assistance and on-site visits, maintaining high user satisfaction and timely resolution.',
    ],
    tags: ['Desktop Support', 'Hardware', 'Printers', 'Remote Assistance', 'Troubleshooting'],
  },
]

export const projects = [
  {
    id: 'failover-cluster',
    number: '01',
    title: 'Windows Server Failover Cluster',
    subtitle: 'High-Availability Infrastructure',
    description:
      'Implemented a high-availability failover cluster in a virtualized environment, simulating enterprise-grade redundancy and testing real failure scenarios to prove system reliability.',
    highlights: [
      'Built the cluster using Windows Server on VMware Workstation within a single physical machine.',
      'Created and configured multiple virtual machines to simulate cluster nodes and shared infrastructure.',
      'Installed and configured Failover Clustering, including cluster validation and quorum setup.',
      'Tested failover scenarios, monitored performance and resolved issues to ensure reliability.',
    ],
    tags: ['Windows Server', 'VMware Workstation', 'Failover Clustering', 'Quorum', 'Cluster Validation'],
    metric: 'HA',
    metricLabel: 'Failover Ready',
    visual: '/assets/project-cluster.svg',
    accent: 'blue',
  },
  {
    id: 'hybrid-network',
    number: '02',
    title: 'Hybrid Enterprise Network',
    subtitle: 'Multi-Tier Web Architecture on AWS',
    description:
      'Designed and deployed a highly available three-tier AWS architecture connected securely to an on-premises VMware environment through a site-to-site VPN.',
    highlights: [
      'Deployed a 3-tier AWS architecture with VPC, subnets, Auto Scaling Groups, Application Load Balancers and RDS MySQL across multiple Availability Zones.',
      'Secured connectivity with Security Groups, NAT Gateway, Internet Gateway and Site-to-Site VPN into on-premises VMware.',
      'Configured CloudWatch, SNS alerts, health checks and failover testing for monitoring and reliability.',
    ],
    tags: ['AWS VPC', 'Auto Scaling', 'ALB', 'RDS MySQL', 'Site-to-Site VPN', 'CloudWatch'],
    metric: '3-Tier',
    metricLabel: 'Architecture',
    visual: '/assets/project-aws.svg',
    accent: 'violet',
  },
]

export const education = {
  degree: 'Bachelor of Commerce (B.Com)',
  school: 'Mahatma Gandhi Arts and Science College',
  location: 'Chendayad, Kannur University, Kerala',
  period: '2022 — 2025',
}

export const certification = {
  title: 'Certified Cloud Computing Professional with Artificial Intelligence',
  issuer: 'Jetking',
  period: '2025 — 2026',
  credential: 'Cloud Computing + AI',
}

export const softSkills = ['Problem Solving', 'Time Management', 'Team Collaboration', 'Leadership', 'Adaptability']

export const languages = ['English', 'Malayalam', 'Hindi']
