// Centralized portfolio content and verified GitHub repository data.
// Update personal contact details or replace `/profile-placeholder.svg` with your own photo in `public/`.

export const PERSONAL_INFO = {
  name: 'Prasant Khadka',
  title: 'Aspiring Full-Stack Developer',
  tagline:
    'Bachelor of Information Technology (BIT) student building web applications, REST APIs, and C++ systems. Currently looking for IT internships to learn and contribute.',
  profileImage: '/profile-placeholder.svg',
  profileImageAlt: 'Prasant Khadka profile photo placeholder',
  githubUrl: 'https://github.com/prasant9748301007-cyber',
  githubHandle: 'prasant9748301007-cyber',
  // Replace with your preferred public contact email before sharing with recruiters.
  email: 'prasant.khadka@example.com',
  isEmailPlaceholder: true,
};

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
    'I am an aspiring full-stack developer currently pursuing a Bachelor of Information Technology (BIT). I enjoy understanding how software works end-to-end—from designing clean user interfaces to writing reliable backend services and structured C++ programs.',
    'Most of my learning comes from building practical projects and reading documentation carefully. Right now, I am focused on strengthening my JavaScript, Python, and backend engineering fundamentals while looking for IT internship opportunities where I can grow alongside experienced developers.',
  ],
  highlights: [
    { label: 'Experience', value: 'Fresher' },
    { label: 'Education', value: 'Bachelor of Information Technology (BIT)' },
    { label: 'Interests', value: 'Full-Stack Web Development & Backend APIs' },
    { label: 'Availability', value: 'Open to IT Internships' },
  ],
};

// Strictly derived from public repositories at https://github.com/prasant9748301007-cyber
export const SKILL_CATEGORIES = [
  {
    category: 'Programming Languages',
    items: ['Python', 'C++ (C++17)', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frontend Development',
    items: [
      'Semantic HTML',
      'Responsive CSS (Flexbox & Grid)',
      'Vanilla JavaScript (ES Modules)',
      'Vite',
    ],
  },
  {
    category: 'Backend Development',
    items: [
      'FastAPI',
      'Uvicorn',
      'Pydantic',
      'REST API Design',
      'Flat-File Persistence',
    ],
  },
  {
    category: 'Tools and Technologies',
    items: ['Git', 'GitHub', 'CMake', 'Docker', 'Pytest', 'FFmpeg', 'yt-dlp', 'YOLOv8'],
  },
];

// Prioritized from public repositories at https://github.com/prasant9748301007-cyber
export const PROJECTS = [
  {
    id: 'clipfetch',
    name: 'ClipFetch – Media Downloader',
    status: 'Completed',
    description:
      'A FastAPI service and static web interface for downloading authorized public video (MP4) and audio (MP3) from TikTok, Instagram, and Facebook. Uses yt-dlp and FFmpeg for media processing alongside URL allowlisting and an outbound filtering proxy.',
    technologies: [
      'Python',
      'FastAPI',
      'Uvicorn',
      'yt-dlp',
      'FFmpeg',
      'HTML',
      'CSS',
      'JavaScript',
      'Docker',
      'Pytest',
    ],
    githubUrl: 'https://github.com/prasant9748301007-cyber/ClipFetch-Media-Downloader-',
    liveDemoUrl: null,
  },
  {
    id: 'hamrobio',
    name: 'HamroBio',
    status: 'In Progress',
    description:
      'A responsive frontend portfolio and link-in-bio platform featuring a live preview studio and multi-page portfolio templates for developers, video editors, and writers, bundled with Vite.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Vite'],
    githubUrl: 'https://github.com/prasant9748301007-cyber/HamroBio',
    liveDemoUrl: null,
  },
  {
    id: 'student-management-system',
    name: 'Student Management System',
    status: 'Completed',
    description:
      'A modular terminal-based management system written in standard C++17 using object-oriented programming and flat-file persistence. Handles student and teacher records, courses, attendance, examinations, grading, fee payments, and text reports.',
    technologies: ['C++17', 'OOP', 'CMake', 'File Handling'],
    githubUrl: 'https://github.com/prasant9748301007-cyber/Student-Management-System',
    liveDemoUrl: null,
  },
  {
    id: 'ppe-detection',
    name: 'PPE Detection System',
    status: 'In Progress',
    description:
      'A construction-site personal protective equipment (PPE) detection application built with YOLOv8m, a FastAPI inference backend, and an HTML/JavaScript frontend.',
    technologies: ['Python', 'FastAPI', 'YOLOv8', 'HTML', 'JavaScript', 'Jupyter Notebook'],
    githubUrl: 'https://github.com/prasant9748301007-cyber/object_detection',
    liveDemoUrl: null,
  },
];

export const EDUCATION_INFO = {
  degree: 'Bachelor of Information Technology (BIT)',
  description:
    'Building a foundation in programming, data structures, object-oriented design, and web technologies through coursework and hands-on software projects.',
};
