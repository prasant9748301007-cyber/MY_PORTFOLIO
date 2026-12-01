// Centralized portfolio content and verified project/CV data.
// Optimized profile photos (AVIF, WebP, JPEG fallback) are served from `public/images/`,
// while the original PNG backup is preserved in `public/images/profile.png` and root.

export const PERSONAL_INFO = {
  name: 'Prasant Khadka',
  initials: 'PK',
  title: 'Aspiring Full-Stack Developer',
  tagline:
    'Fourth-year Bachelor of Information Technology (BIT) student interested in software development, web applications, and backend services. Currently looking for IT internship opportunities.',
  location: 'Dolakha, Nepal',
  phone: '+977 9748301007',
  phoneHref: 'tel:+9779748301007',
  email: 'prasantkhadka812@gmail.com',
  githubUrl: 'https://github.com/prasant9748301007-cyber',
  githubHandle: 'prasant9748301007-cyber',
  linkedinUrl: 'https://linkedin.com/in/prasant-khadka-7032bb345',
  linkedinHandle: 'prasant-khadka-7032bb345',
  instagramUrl: 'https://www.instagram.com/prashant__________7/',
  facebookUrl: 'https://www.facebook.com/prashant.khadka.834740',
  profileImage: '/images/profile.webp',
  profileImageSmall: '/images/profile-560.webp',
  profileImageAvif: '/images/profile.avif',
  profileImageAvifSmall: '/images/profile-560.avif',
  profileImageFallback: '/images/profile.jpg',
  profileImageAlt: 'Prasant Khadka coding at a modern workspace',
};

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: PERSONAL_INFO.githubUrl,
    ariaLabel: 'Prasant Khadka on GitHub (opens in a new tab)',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: PERSONAL_INFO.linkedinUrl,
    ariaLabel: 'Prasant Khadka on LinkedIn (opens in a new tab)',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: PERSONAL_INFO.instagramUrl,
    ariaLabel: 'Prasant Khadka on Instagram (opens in a new tab)',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: PERSONAL_INFO.facebookUrl,
    ariaLabel: 'Prasant Khadka on Facebook (opens in a new tab)',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_INFO = {
  paragraphs: [
    'I am a fourth-year Bachelor of Information Technology (BIT) student at Kantipur City College, Purbanchal University. I have hands-on experience building web applications and software projects.',
    'My interests include web development, backend development, software development, media processing, and AI-based projects. I am currently looking for IT internship opportunities where I can improve my skills and gain practical experience.',
  ],
  highlights: [
    { label: 'Degree', value: 'BIT (4th Year, 7th Semester)' },
    { label: 'Location', value: 'Dolakha, Nepal' },
    {
      label: 'Focus Areas',
      value: 'Web, Backend, Software & AI Projects',
    },
    { label: 'Status', value: 'Open to IT Internships' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    category: 'Programming Languages',
    items: ['Python', 'Java', 'PHP', 'C', 'C++'],
  },
  {
    category: 'Frontend Development',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Backend Development',
    items: ['FastAPI'],
  },
  {
    category: 'Database',
    items: ['MySQL', 'SQL'],
  },
  {
    category: 'Development Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Docker'],
  },
  {
    category: 'Additional Technologies',
    items: ['YOLOv8', 'yt-dlp', 'FFmpeg'],
  },
];

export const PROJECTS = [
  {
    id: 'clipfetch',
    name: 'ClipFetch — Media Downloader Web Application',
    status: 'Completed',
    description:
      'Developed a web application to handle authorized media-download requests. Implemented URL validation and backend request handling with FastAPI, and integrated yt-dlp and FFmpeg for MP4 video and MP3 audio processing.',
    technologies: ['Python', 'FastAPI', 'JavaScript', 'yt-dlp', 'FFmpeg'],
    githubUrl: 'https://github.com/prasant9748301007-cyber/ClipFetch-Media-Downloader-',
    liveDemoUrl: null,
  },
  {
    id: 'hamrobio',
    name: 'HamroBio — Personal Portfolio & Bio-Link Platform',
    status: 'Completed',
    description:
      'A responsive portfolio and bio-link platform with customizable profiles and templates for developers, video editors, and writers to showcase personal information and professional links.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/prasant9748301007-cyber/HamroBio',
    liveDemoUrl: null,
  },
  {
    id: 'product-flow-tracer',
    name: 'Product Flow Tracer — Inventory Management System',
    status: 'Completed',
    description:
      'Built an inventory management application for organizing products and tracking product flow.',
    technologies: ['Java'],
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'student-management-system',
    name: 'Student Management System',
    status: 'Completed',
    description:
      'Completed an application for managing student records, attendance, and academic results using file-based storage.',
    technologies: ['C++'],
    githubUrl: 'https://github.com/prasant9748301007-cyber/Student-Management-System',
    liveDemoUrl: null,
  },
  {
    id: 'smartvision',
    name: 'SmartVision — AI-Powered PPE Detection System',
    status: 'Completed',
    description:
      'Developed an AI-powered system to identify safety equipment, including helmets and protective vests, in construction-site footage.',
    technologies: ['Python', 'FastAPI', 'YOLOv8'],
    githubUrl: 'https://github.com/prasant9748301007-cyber/object_detection',
    liveDemoUrl: null,
  },
  {
    id: 'tic-tac-toe',
    name: 'Tic-Tac-Toe Game',
    status: 'Completed',
    description:
      'Created a command-line Tic-Tac-Toe game using the C programming language.',
    technologies: ['C'],
    githubUrl: null,
    liveDemoUrl: null,
  },
];

export const EDUCATION_LIST = [
  {
    id: 'bit',
    degree: 'Bachelor of Information Technology (BIT)',
    institution: 'Kantipur City College (KCC), Purbanchal University',
    location: 'Putalisadak, Kathmandu',
    period: '2023 – Present',
    details: 'Fourth Year, Seventh Semester • Expected Graduation: 2027',
  },
  {
    id: 'plus-two',
    degree: 'Higher Secondary Education (+2)',
    institution: 'Nobel Academy',
    location: 'New Baneshwor, Kathmandu',
    period: null,
    details: null,
  },
];
