export const RESUME_DATA = {
  profile: {
    firstName: 'Bhanu',
    displayName: 'BHANU',
    fullName: 'Kollepara Bhanu Prathap',
    role: 'Python Full-Stack & AI/ML Engineer',
    phone: '+91 7981796105',
    email: 'bhanuprathapkollepara@gmail.com',
    linkedinUrl: 'https://www.linkedin.com',
    githubUrl: 'https://github.com',
    avatarUrl: '/images/profile-portrait.jpg',
    heroBadgeWord: 'Build',
    heroHeadlineSuffix: 'Products that people use',
    heroSummary:
      'Computer Science & Engineering graduate (2026) crafting Python-based full-stack applications with Django, FastAPI, RESTful APIs, and MySQL—combined with Machine Learning, Generative AI, NLP, and Computer Vision.',
  },

  marqueeSkills: [
    'Python & Django',
    'FastAPI & REST APIs',
    'Generative AI & LLMs',
    'Computer Vision',
    'Machine Learning',
    'NLP & Speech AI',
    'MySQL & Databases',
    'HTML5 / CSS3 / JS',
    'Data Structures & OOP',
  ],

  services: [
    {
      id: 'fullstack',
      title: 'Full-Stack Development',
      description:
        'End-to-end Python web applications with Django, FastAPI, responsive HTML5/CSS3/JS interfaces, authentication, and MySQL databases.',
      iconType: 'layers',
    },
    {
      id: 'ai-llm',
      title: 'Generative AI & LLMs',
      description:
        'Intelligent applications powered by Gemini 1.5 Flash, Sentence-BERT, semantic text processing, and conversational AI chatbots.',
      iconType: 'sparkles',
    },
    {
      id: 'backend',
      title: 'Backend & REST APIs',
      description:
        'Scalable backend architectures with Django REST Framework, FastAPI, clean CRUD workflows, JSON payloads, and rigorous API testing.',
      iconType: 'cursor',
    },
    {
      id: 'vision-nlp',
      title: 'Computer Vision & NLP',
      description:
        'Real-time multimodal pipelines integrating YOLOv8, OpenCV, MediaPipe FaceMesh, and Vosk speech recognition.',
      iconType: 'eye',
    },
    {
      id: 'ml-data',
      title: 'Machine Learning & Data',
      description:
        'Data preprocessing, feature engineering, model training, and evaluation using NumPy, Pandas, and Scikit-learn.',
      iconType: 'cpu',
    },
  ],

  projects: [
    {
      id: 'interview-assessment-llm',
      title: 'AI-Powered Interview Assessment System Using LLM',
      shortHeading: 'AI Interview Assessment adapts to every resume with voice & vision.',
      description:
        'A Python-based multimodal interview platform that parses candidate resumes to generate personalized questions, captures spoken responses via speech recognition, and evaluates performance using LLMs and computer vision.',
      tickerText: 'INTERVIEW ASSESSMENT AI',
      tags: ['LLM & Voice AI', 'Computer Vision', 'Python'],
      mockupType: 'interview',
      techStack: [
        'Python',
        'Gemini 1.5 Flash',
        'Sentence-BERT',
        'NLP',
        'Vosk',
        'MediaPipe FaceMesh',
        'OpenCV',
      ],
      highlights: [
        'Developed a Python-based application to generate personalized interview questions using candidate resume information.',
        'Integrated Gemini 1.5 Flash and Sentence-BERT for AI-based question generation and semantic text processing.',
        'Worked with Vosk, MediaPipe FaceMesh, and OpenCV to support speech recognition and computer vision components.',
        'Implemented voice-based interview interaction to support spoken responses and real-time speech recognition.',
        'Integrated assessment functionality to analyze candidate responses and support automated interview evaluation.',
      ],
    },
    {
      id: 'arogyaconnect',
      title: 'ArogyaConnect – AI-Powered Healthcare Appointment System',
      shortHeading: 'ArogyaConnect streamlines healthcare booking with an AI chatbot.',
      description:
        'A full-stack healthcare platform built with Python, Django, and MySQL to manage doctor profiles, user accounts, and appointments—featuring an integrated AI chatbot for conversational triage and booking.',
      tickerText: 'AROGYACONNECT HEALTHCARE',
      tags: ['Django Full-Stack', 'AI Chatbot', 'MySQL'],
      mockupType: 'healthcare',
      techStack: [
        'Python',
        'Django',
        'MySQL',
        'HTML5',
        'CSS3',
        'JavaScript',
        'REST APIs',
        'AI Chatbot',
      ],
      highlights: [
        'Developed a full-stack healthcare website using Python and Django to manage doctor information, user accounts, and appointments.',
        'Implemented an AI-powered chatbot enabling users to ask healthcare-related questions and book appointments conversationally.',
        'Integrated chatbot functionality directly with the appointment booking workflow to simplify user interactions.',
        'Implemented user authentication, CRUD operations, input validation, and MySQL database integration.',
        'Developed responsive website interfaces using HTML5, CSS3, and JavaScript.',
      ],
    },
  ],

  expertiseHighlights: [
    {
      title: 'Backend & Databases',
      description:
        'Django, Django REST Framework, FastAPI, RESTful APIs, CRUD Operations, JSON, and MySQL schema & query optimization.',
      bgTint: '#E0D9FF',
      iconColor: '#5B4FE8',
      iconType: 'server',
    },
    {
      title: 'AI, ML & Vision Stack',
      description:
        'Gemini 1.5 Flash, Sentence-BERT, NLP, YOLOv8, OpenCV, MediaPipe, Vosk, Scikit-learn, NumPy, and Pandas.',
      bgTint: '#C8F4DF',
      iconColor: '#169C63',
      iconType: 'brain',
    },
    {
      title: 'Core CS & Frontend',
      description:
        'Python, JavaScript, SQL, OOP, DSA, OS, Computer Networks, DBMS, HTML5, CSS3, Git, GitHub, Postman, and SDLC.',
      bgTint: '#FFE3C2',
      iconColor: '#D97736',
      iconType: 'code',
    },
  ],

  toolBadges: [
    { name: 'Python', gradient: 'from-[#A5D6B7] to-[#74B49B]', glyph: 'py' },
    { name: 'Django', gradient: 'from-[#C5BDF5] to-[#988CE8]', glyph: 'dj' },
    { name: 'FastAPI', gradient: 'from-[#F3B6B6] to-[#E58A8A]', glyph: 'fa' },
    { name: 'Gemini AI', gradient: 'from-[#EBB5B5] to-[#D48383]', glyph: 'ai' },
    { name: 'OpenCV', gradient: 'from-[#A9DCD3] to-[#6BBCAE]', glyph: 'cv' },
    { name: 'MySQL', gradient: 'from-[#C3D3E8] to-[#87A8D0]', glyph: 'db' },
  ],

  aboutBento: {
    pillars: [
      { label: 'ARCHITECTURE', color: '#8CA7F8', icon: 'hierarchy' },
      { label: 'ALGORITHMS', color: '#E8C547', icon: 'proximity' },
      { label: 'SCALABILITY', color: '#9D8DF1', icon: 'alignment' },
    ],
    experienceCount: '3',
    experienceLabel: 'Internships',
    experienceHeading: 'Engineering Full-Stack & AI',
    experienceDescription:
      'Hands-on industry & virtual internships across Machine Learning, Generative AI (Google Cloud Curriculum), and Python Full-Stack Development.',
    craftQuote:
      "I don't write code just to pass tests. I engineer clean, scalable systems that solve real problems.",
    educationTitle: 'B.Tech CSE (AIDS)',
    educationSubtitle: 'Kakinada Institute of Engineering & Technology • 2022–2026 • CGPA 7.02/10',
    cursorTagLeft: 'AI / ML',
    cursorTagRight: 'Full-Stack',
    processSteps: ['Discover', 'Architect', 'Build', 'Evaluate', 'Deploy'],
    coreLanguages: [
      { name: 'PYTHON', level: 95 },
      { name: 'SQL / MYSQL', level: 88 },
      { name: 'JAVASCRIPT', level: 82 },
    ],
  },

  internships: [
    {
      role: 'Machine Learning Intern',
      company: 'Cognifyz Technologies',
      program: 'AICTE Internship Program',
      period: 'April – June 2025',
      points: [
        'Gained practical exposure to Machine Learning concepts, algorithms, and model development.',
        'Worked with Python, NumPy, Pandas, and Scikit-learn for data preprocessing and analysis.',
        'Explored complete ML workflows including data preparation, model training, and evaluation.',
      ],
    },
    {
      role: 'Python Full Stack Development Intern',
      company: 'AICTE – EduSkills Academy',
      program: '10-Week Virtual Internship',
      period: 'April – June 2025',
      points: [
        'Completed an intensive 10-week program focused on Python Full Stack Development.',
        'Built end-to-end applications with Python, Django, HTML5, CSS3, JavaScript, and MySQL.',
      ],
    },
    {
      role: 'Generative AI Virtual Intern',
      company: 'AICTE – EduSkills',
      program: 'Google Cloud Curriculum',
      period: 'July – September 2024',
      points: [
        'Completed a 10-week virtual internship covering Generative AI fundamentals and emerging technologies.',
        'Gained exposure to cloud-oriented AI solutions and Generative AI application design.',
      ],
    },
  ],

  certifications: [
    { title: 'Introduction to Data Science', issuer: 'Cisco' },
    { title: 'Database and SQL', issuer: 'Infosys' },
    { title: 'Generative AI for All', issuer: 'Infosys' },
    { title: 'Deep Learning for Developers', issuer: 'Infosys' },
    { title: 'Natural Language for Developers', issuer: 'Infosys' },
  ],

  faqs: [
    {
      question: 'What technologies and frameworks do you specialize in?',
      answer:
        'I specialize in Python backend and full-stack development using Django, Django REST Framework, FastAPI, MySQL, HTML5, CSS3, and JavaScript—alongside AI/ML tools including Gemini 1.5 Flash, Sentence-BERT, Scikit-learn, YOLOv8, OpenCV, and MediaPipe.',
    },
    {
      question: 'Can you share highlights of your internship experience?',
      answer:
        'I completed three internships: a Machine Learning Internship at Cognifyz Technologies (April–June 2025), a Python Full Stack Development Internship at AICTE–EduSkills Academy (April–June 2025), and a Generative AI Virtual Internship under the AICTE–EduSkills Google Cloud Curriculum (July–September 2024).',
    },
    {
      question: 'What kind of AI and full-stack projects have you built?',
      answer:
        'My featured projects include an AI-Powered Interview Assessment System (combining Gemini 1.5 Flash, Sentence-BERT, Vosk speech recognition, MediaPipe FaceMesh, and OpenCV) and ArogyaConnect (a Django + MySQL healthcare platform with an integrated AI appointment chatbot).',
    },
    {
      question: 'What is your educational background and coursework?',
      answer:
        'I am pursuing a B.Tech in Computer Science & Engineering (Artificial Intelligence & Data Science) at Kakinada Institute of Engineering and Technology (2022–2026, CGPA: 7.02/10), with strong foundations in OOP, DSA, OS, Computer Networks, and DBMS.',
    },
    {
      question: 'How can I reach you for software or AI/ML roles?',
      answer:
        'You can reach me directly at bhanuprathapkollepara@gmail.com or +91 7981796105, or click the "Let\'s talk" button in the navigation bar to send a quick message.',
    },
  ],
};
