// General Purpose Journal

// Falls back to / when run by plain Node (the PDF script)
const base = import.meta.env?.BASE_URL ?? '/'

export const journalIntro =
  '304 hours of systems administration and IT infrastructure training, week by week.'

export const journal = [
  {
    week: 1,
    date: '1 to 3 Jul 2026',
    hours: 24,
    title: 'Onboarding and Ubuntu setup',
    text: 'I learned the company policies, prepared my workstation and installed Ubuntu 24.04 from a bootable USB. I was introduced to WordPress and Docker, published a sample page and deployed WordPress in containers.',
    tags: ['Ubuntu', 'WordPress', 'Docker'],
    photos: [{ src: base + 'images/journal/cornersteel/ubuntu-setup.jpg', caption: 'Ubuntu Setup' }],
  },
  {
    week: 2,
    date: '6 to 10 Jul 2026',
    hours: 40,
    title: 'Docker Compose deployment',
    text: 'I practised Linux commands and deployed a multi-container web app with Next.js, Laravel, MySQL and Nginx, then pushed it to GitHub. I also studied Proxmox VE and RAID 0, 1, 5, 6 and 10.',
    tags: ['Linux', 'Docker Compose', 'Git', 'RAID'],
    photos: [{ src: base + 'images/journal/cornersteel/docker-terminal.jpg', caption: 'Running containers and database migrations' }],
  },
  {
    week: 3,
    date: '13 to 17 Jul 2026',
    hours: 40,
    title: 'Storage and network shares',
    text: 'I prepared to present my CRUD deployment, helped introduce the ERPNext team to Ubuntu, and studied NAS, SAN, DAS, SMB, CIFS and NFS. I mounted a Synology NAS shared folder as a network drive.',
    tags: ['Synology NAS', 'CIFS', 'NFS'],
    photos: [{ src: base + 'images/journal/cornersteel/synology-nas.jpg', caption: 'Synology NAS shared folder' }],
  },
  {
    week: 4,
    date: '20 to 24 Jul 2026',
    hours: 40,
    title: 'RAID 5 and Proxmox VE',
    text: 'I set up a persistent NFS mount, helped configure RAID 5 with four 1 TB drives on a Dell PowerEdge R630, and installed and configured Proxmox VE. I started KnowtesApp and helped plan the Active Directory structure.',
    tags: ['RAID 5', 'Proxmox VE', 'Active Directory'],
    photos: [{ src: base + 'images/journal/cornersteel/server-setup.jpg', caption: 'Server firmware startup screen' }],
  },
  {
    week: 5,
    date: '27 to 31 Jul 2026',
    hours: 40,
    title: 'Active Directory and Group Policy',
    text: 'I created an Organizational Unit, domain users and Group Policies in Samba AD, tested restrictions on Windows clients, and helped join employee computers to the domain.',
    tags: ['Samba AD', 'Group Policy', 'Windows'],
    photos: [{ src: base + 'images/journal/cornersteel/create-ou.png', caption: 'OU created in Samba AD' }],
  },
  {
    week: 6,
    date: '3 to 7 Aug 2026',
    hours: 40,
    title: 'Proxies, logging and monitoring',
    text: 'I studied forward and reverse proxies with Nginx, began centralized logging with Grafana Alloy, Loki and Grafana, and troubleshot domain access and SSH key authentication.',
    tags: ['Nginx', 'Grafana', 'Loki', 'SSH'],
    photos: [{ src: base + 'images/journal/cornersteel/grafana-alloy.png', caption: 'Grafana Alloy logging setup' }],
  },
  {
    week: 7,
    date: '10 to 14 Aug 2026',
    hours: 40,
    title: 'Security testing and automation',
    text: 'I helped test security policies before rollout, improve the Grafana dashboard, configure time sync (NTP) and prepare an Ansible controller for Linux computers.',
    tags: ['Ansible', 'NTP', 'GPO'],
    photos: [{ src: base + 'images/journal/cornersteel/ansible-controller.jpg', caption: 'Sudo rules for domain groups on Linux' }],
  },
  {
    week: 8,
    date: '17 to 20 Aug 2026',
    hours: 32,
    title: 'Troubleshooting and data center',
    text: 'Our team tested the Ansible controller, fixed Group Policy update issues, joined the remaining Linux computers to the domain, documented the project and helped install two servers in the data center.',
    tags: ['Ansible', 'Firewall', 'Documentation'],
    photos: [{ src: base + 'images/journal/cornersteel/network-rack.jpg', caption: 'Network rack' }],
  },
  {
    week: 9,
    date: '24 Aug 2026',
    hours: 8,
    title: 'Wrap-up',
    text: 'I finalized my documentation, completed the required hours and reviewed Linux fundamentals.',
    tags: ['Documentation', 'Linux'],
    photos: [{ src: base + 'images/journal/cornersteel/final-docu.jpg', caption: 'Final documentation' }],
  },
]
