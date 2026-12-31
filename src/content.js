// Content

// Works on Vercel (root) and GitHub Pages (sub folder). Plain node, used by the PDF script, falls back to /.
const base = import.meta.env?.BASE_URL ?? '/'

export const profile = {
  name: 'John Paul G. Semreno',
  role: 'Network Engineer / DevOps Engineer',
  tagline:
    'Computer Engineering Technology student specializing in Network Engineering, with 300+ hours of hands-on systems administration and IT infrastructure training.',
  location: 'Metro Manila, Philippines',
  photo: base + 'images/me.webp', // cutout with a transparent background, shown in the Hero
  aboutPhoto: base + 'images/about.webp', // cutout shown in the middle of the About section
  pdfPhoto: base + 'images/me.jpg', // same photo on white, for the Portfolio PDF (pdfkit cannot read webp)
  resume: '', // plain public CV link for the Hero button. Leave empty: the CV is locked in Contact
  email: 'paulgamuzaran@gmail.com',
  github: 'https://github.com/jCpE3',
  linkedin: 'https://www.linkedin.com/in/semrenojohnpaulg',
  facebook: '', // e.g. 'https://www.facebook.com/your-username' (hidden until filled)
  pdf: base + 'John_Paul_Semreno_Portfolio.pdf', // made by "npm run pdf", leave '' to hide the button
}

// Download buttons in Contact. The PDFs live in public/documents/ and are public.
// To update one, replace the PDF with the same name. To add one, add a line here.
export const documents = [
  { label: 'Resume', file: 'John_Paul_Semreno_Resume.pdf' },
  { label: 'CV', file: 'John_Paul_Semreno_CV.pdf' },
]

export const about = [
  'I am a Computer Engineering student specializing in Network Engineering, with 300 hours of hands-on IT infrastructure and systems administration experience. I work with Linux, networking, Docker and application deployment, and with full-stack tools like Laravel, Next.js and PostgreSQL.',
  'I am interested in DevOps, automation and building secure, reliable systems, and I am looking for a junior network or DevOps role where I can learn from senior engineers.',
]

// "points" are always visible on the page.
export const experience = [
  {
    period: 'Jul to Aug 2026',
    title: 'Systems Administration / IT Infrastructure Intern',
    place: 'Cornersteel Systems Corporation',
    points: [
      'Configured a Samba Active Directory domain: Organizational Units, users, Group Policies and joining computers to the domain.',
      'Deployed multi-container web apps (frontend, backend, database, Nginx) with Docker Compose.',
      'Helped set up RAID 5 on a Dell PowerEdge R630, then installed and configured Proxmox VE.',
    ],
    journal: true, // View more opens the timeline in journal.js
  },
]

export const projects = [
  // Under construction: details are held back until the thesis is done.
  // The full entry is saved in private/iskonect/ (not published).
  {
    title: 'ISKONECT',
    description: 'Ongoing group thesis project. Under construction. Details will be published after the thesis.',
    tags: [],
    image: '',
    live: '',
    code: '',
    period: 'Started Dec 2026',
    role: 'Group thesis project at PUP',
    status: 'Under construction',
    overview: 'This project is still in development. More details, photos and results will be added after the thesis is done.',
    points: [],
    photos: [],
  },
  {
    title: 'This portfolio',
    description: 'A responsive site with dark mode and animations, built with React, Vite and Tailwind CSS.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'GitHub', 'GitHub Pages'],
    image: base + 'images/projects/portfolio_website/portfolio-website.jpg',
    live: '',
    code: '',
    period: 'Dec 2026 to present',
    role: 'Design and development',
    overview: 'The site you are looking at. It is built with React, Vite and Tailwind CSS, with version control on GitHub and automatic publishing through GitHub Actions and GitHub Pages.',
    points: [
      'Responsive on phones, tablets and desktops',
      'Dark mode that remembers your choice',
      'Animations that respect the reduce-motion setting',
      'Interactive project documentation: every project opens its own details',
      'Built and published automatically by GitHub Actions on every push',
    ],
    photos: [],
  },
  {
    title: 'Autonomous Line-Follower Robot',
    description: 'An ESP32/Arduino robot using a PID control loop and shortest-path navigation. May to Jun 2026.',
    tags: ['ESP32', 'Arduino', 'PID'],
    image: base + 'images/projects/line_follower_robot/line-follower-robot.jpg',
    live: '',
    code: '',
    period: 'May to Jun 2026',
    overview: 'An autonomous robot that follows a line using an ESP32/Arduino controller, a PID control loop to stay on track, and shortest-path navigation.',
    points: ['PID control loop for steady line tracking', 'Shortest-path navigation'],
    photos: [
      {
        src: base + 'images/projects/line_follower_robot/prototype.jpeg',
        caption: 'Project Prototype',
      },
    ],
  },
  {
    title: 'Bluetooth Cleaning Robot',
    description: 'A research project: an Arduino-based robot with mobile app controls and motor drivers. Dec 2025 to Feb 2026.',
    tags: ['Arduino', 'Bluetooth', 'Motor drivers'],
    image: base + 'images/projects/bluetooth_cleaning_robot/bluetooth-cleaning-robot.jpg',
    live: '',
    code: '',
    period: 'Dec 2025 to Feb 2026',
    overview: 'A research project on an Arduino-based cleaning robot that is controlled from a mobile app over Bluetooth and moved by motor drivers.',
    points: ['Mobile app controls over Bluetooth', 'Motor drivers for movement'],
    photos: [
      {
        src: base + 'images/projects/bluetooth_cleaning_robot/documentation.jpg',
        caption: 'Project documentation'
      },
    ],
  },
  {
    title: 'KnowtesApp',
    description: 'A personal CRUD web app I started during my internship, running in Docker containers.',
    tags: ['Next.js', 'Laravel', 'PostgreSQL', 'Nginx', 'Docker'],
    image: '',
    live: '',
    code: '',
    period: 'Started Jul 2026',
    role: 'Personal project',
    overview: 'A personal CRUD web app that I started during my internship at Cornersteel. It runs in Docker containers managed with Docker Compose.',
    points: [
      'Frontend in Next.js and backend in Laravel',
      'PostgreSQL database and an Nginx reverse proxy',
      'Every part runs in its own container',
    ],
    photos: [],
  },
]

// The first 3 groups are visible, the rest appear after View more.
export const skills = [
  { group: 'Programming and web', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Java', 'Python', 'SQL'] },
  { group: 'Frameworks and libraries', items: ['Laravel', 'Next.js', 'Bootstrap', 'Tailwind CSS'] },
  { group: 'Databases and web servers', items: ['PostgreSQL', 'MySQL', 'Nginx'] },
  { group: 'DevOps and containers', items: ['Docker', 'Docker Compose', 'Ansible'] },
  { group: 'Operating systems', items: ['Ubuntu Linux', 'Windows 10/11'] },
  { group: 'Systems admin', items: ['Samba Active Directory', 'RSAT', 'Group Policy', 'User and domain management'] },
  { group: 'Infrastructure', items: ['Proxmox VE', 'VirtualBox', 'Dell PowerEdge', 'Synology NAS', 'RAID 5'] },
  { group: 'Monitoring', items: ['Grafana', 'Loki', 'Grafana Alloy'] },
  { group: 'Networking', items: ['TCP/IP', 'DNS', 'DHCP', 'VLANs', 'Routing', 'Switching', 'Subnetting'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Cisco Packet Tracer'] },
  { group: 'AI tools', items: ['Claude AI', 'OpenAI', 'Gemini'] },
]

// image = wide photo of the campus, logo = school seal. Both are optional.
export const education = [
  {
    period: '2024 to present',
    current: true,
    title: 'Diploma in Computer Engineering Technology (Network Engineering)',
    place: 'Polytechnic University of the Philippines, Sta. Mesa',
    note: 'Expected graduation: 2027',
    image: base + 'images/education/pup-banner.webp',
    imageAlt: 'Polytechnic University of the Philippines pillars at the Sta. Mesa campus',
    logo: base + 'images/education/pup-logo.webp',
    logoAlt: 'Polytechnic University of the Philippines seal',
    highlights: [
      'Specializing in Network Engineering',
      'Completed a 304-hour systems administration internship in 2026',
      'Holds two TESDA National Certificates II, plus Cisco and Huawei courses',
    ],
  },
  {
    period: '2022 to 2024',
    title: 'Diploma in Information and Communications Technology',
    place: 'Arellano University Jose Rizal High School',
    note: 'Technical-Vocational-Livelihood (TVL) track, ICT',
    image: base + 'images/education/arellano-campus.webp',
    imageAlt: 'Arellano University Jose Rizal campus building',
    logo: base + 'images/education/arellano-logo.webp',
    logoAlt: 'Arellano University seal',
    highlights: [
      'Programming: C# and Java',
      'Front end: HTML, CSS and JavaScript',
      'Back end: PHP, with SQL databases in phpMyAdmin',
    ],
  },
]

// All are listed in a fixed-height scroll box.
// badge = the issuer's badge image (optional). Entries with a badge also show in the badge slider.
export const certifications = [
  { name: 'Cisco Networking Academy: Networking Devices and Initial Configuration (Sep 2026)', image: base + 'images/certificates/cisco-net-devices.jpg', badge: base + 'images/badges/networking-devices-and-initial-configuration.webp' },
  { name: 'Cisco Networking Academy: Networking Basics (Jun 2026)', image: base + 'images/certificates/cisco-networking-basics.jpg', badge: base + 'images/badges/networking-basics.webp' },
  { name: 'Huawei ICT Academy: Data Communication and Network Technology (May 2026)', image: base + 'images/certificates/huawei-ict-academy.jpg' },
  { name: 'TESDA NC II: Mechatronics Servicing (May 2026)', image: base + 'images/certificates/tesda-mechatronics.jpg' },
  { name: 'Cisco Networking Academy: Security and Connectivity Support (Feb 2026)', image: base + 'images/certificates/cisco-security.jpg', badge: base + 'images/badges/security-and-connectivity-support.webp' },
  { name: 'Cisco Networking Academy: Industrial IoT and Control Systems in Energy (Feb 2026)', image: base + 'images/certificates/cisco-industrial-iot.jpg' },
  { name: 'Simplilearn SkillUP: Introduction to Cybercrime (Oct 2025)', image: base + 'images/certificates/intro-to-cybercrime.jpg' },
  { name: 'TESDA NC II: Computer Systems Servicing (Jun 2025)', image: base + 'images/certificates/tesda-css.jpg' },
]

// Short courses, seminars, webinars, organizations and other activities.
// The section appears when this list has at least one entry. Newest first is a good order.
// "type" is the small label on the card, for example Training, Seminar, Webinar, Organization,
// Volunteer, Competition or Exposure. Only "type" and "title" are required.
//
// Template to copy:
// {
//   type: 'Seminar',
//   title: 'Name of the event or role',
//   place: 'Organizer or organization',
//   location: 'City or Online',
//   period: 'Mar 2026',
//   image: base + 'images/activities/name.jpg', // optional banner, wide 4:1 works best
//   imageAlt: 'Short description of the banner',
//   points: ['What you did or learned.'],
// },
export const activities = [
  {
    type: 'Organization',
    title: 'Enterprise Networking Cadet, Member',
    place: 'Cisco NetConnect PUP Manila (CNCP)',
    location: 'Polytechnic University of the Philippines, Manila',
    period: 'Oct 2026 to present',
    image: base + 'images/activities/cncp-banner.jpg',
    imageAlt: 'Cisco NetConnect, Polytechnic University of the Philippines, Sta. Mesa, Manila',
    points: ['Member of the Enterprise Networking cadet track of the Cisco NetConnect student organization.'],
  },
  {
    type: 'Training',
    title: 'IT internship training and workplace orientation',
    place: 'Global Knowledge (GK) College of Business, Arts, and Technology',
    location: 'Mandaluyong City, Metro Manila',
    period: 'Feb 2024',
    points: [
      'Completed a one-day IT internship training and workplace orientation.',
      'Worked with a team to build a portfolio website using Wix CMS.',
    ],
  },
]
