export const fallbackProfile = {
  name: 'Puja Davghat',
  title: 'Full-Stack Developer',
  headline: 'Full-Stack Developer building practical digital experiences.',
  typingTexts: [
    'Full-Stack Developer',
    'React & Node.js Specialist',
    'Computer Engineering Student'
  ],
  summary:
    'I turn ideas into functional web applications through clean frontend interfaces, reliable backend systems and thoughtful user experiences.',
  about:
    "I'm a Computer Engineering student and Full-Stack Developer who enjoys building practical, user-friendly web applications. I have hands-on experience with React.js, Node.js, MongoDB, MySQL, PHP, Python and Django, and I've built food-ordering platforms, a blogging system, an e-commerce app, a city-discovery platform and AI-powered features. During my internship at SUMAGO INFOTECH I worked on frontend development, backend integration and API testing. As a member of the Incubation Center at D. Y. Patil College of Engineering & Innovation, I help build and deploy real-world software. My goal is to build scalable, efficient and intuitive digital products while continuously growing as a developer.",
  location: 'Pune, Maharashtra, India',
  email: 'davghatpooja@gmail.com',
  github: 'https://github.com/Puja-davghat',
  linkedin: 'https://linkedin.com/in/puja-davghat',
  resumeUrl: '/resume.pdf',
  photoUrl: '/puja-photo.jpg',
  availabilityText: 'Open to internships and junior roles',
  stats: {
    projectsCount: 3,
    internshipsCount: 1,
    incubationCenter: 'Incubation Center Member',
    diplomaScore: '89.88%',
    certificatesCount: 4,
    publicationsCount: 2
  }
};

export const fallbackProjects = [
  {
    _id: 'p1',
    title: 'MealBook',
    slug: 'mealbook',
    shortDescription:
      'Digital pre-order meal booking & canteen management platform eliminating queues with instant QR tokens and live kitchen analytics.',
    longDescription:
      'MealBook is an incubated startup platform at D. Y. Patil College of Engineering & Innovation. It eliminates canteen queues through digital pre-ordering, automated meal token issuance via dynamic QR codes, real-time kitchen preparation boards, and cashless UPI checkouts.',
    features: [
      'Digital pre-ordering workflow with menu scheduling',
      'Instant QR meal token generation & scan-to-claim redemption',
      'Real-time kitchen order dispatch & status board',
      'Cashless UPI payments & transaction history',
      'Admin analytics dashboard for canteen demand forecasting'
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'QR API'],
    category: 'fullstack',
    liveUrl: 'https://mealbook.in',
    githubUrl: 'https://github.com/Puja-davghat/mealbook',
    images: [],
    featured: true,
    order: 1,
    status: 'live'
  },
  {
    _id: 'p2',
    title: 'CityPulse',
    slug: 'citypulse',
    shortDescription:
      'Curated city discovery and urban navigation guide featuring interactive landmark discovery, route comparisons, and community safety feeds.',
    longDescription:
      'CityPulse is a modern, editorial city guide for Jaipur, India. Built with Next.js and Tailwind CSS, it features curated food counters, heritage havelis, interactive maps with pin markers, intelligent route comparison (fast direct routes vs. calm illuminated alleys), and safety emergency notices.',
    features: [
      'Curated recommendations for food, stays, and heritage monuments',
      'Interactive visual city map with categorized pins',
      'Smart route comparator for walking distances and pathway ambience',
      'Community safety notices and verified emergency hotlines',
      'Personal day itinerary planner'
    ],
    techStack: ['Next.js', 'React.js', 'Tailwind CSS', 'Lucide Icons', 'Vercel'],
    category: 'fullstack',
    liveUrl: 'https://city-pulse-one-coral.vercel.app',
    githubUrl: 'https://github.com/Puja-davghat/city-pulse',
    images: [],
    featured: true,
    order: 2,
    status: 'live'
  },
  {
    _id: 'p3',
    title: 'Inkwell',
    slug: 'inkwell',
    shortDescription:
      'Full-stack editorial blogging and publishing platform with article management, category taxonomies, and service modules.',
    longDescription:
      'Inkwell is a full-featured publishing platform built for modern writers and content creators. It provides responsive editorial layouts, content categorization, author service showcases, and clean reader experiences.',
    features: [
      'Responsive editorial layout with rich article reading',
      'Categorized content navigation and search',
      'Integrated course and service discovery showcase',
      'Clean reader typography and optimized loading states'
    ],
    techStack: ['Node.js', 'Express.js', 'MongoDB', 'React.js', 'Render'],
    category: 'fullstack',
    liveUrl: 'https://inkwell-blog-platform-6j28.onrender.com',
    githubUrl: 'https://github.com/Puja-davghat/inkwell-blog',
    images: [],
    featured: true,
    order: 3,
    status: 'live'
  }
];

export const fallbackSkills = {
  Languages: [
    { name: 'JavaScript', icon: 'SiJavascript' },
    { name: 'Python', icon: 'SiPython' },
    { name: 'PHP', icon: 'SiPhp' },
    { name: 'Java', icon: 'FaJava' },
    { name: 'C', icon: 'SiC' },
    { name: 'C++', icon: 'SiCplusplus' }
  ],
  Frontend: [
    { name: 'React.js', icon: 'SiReact' },
    { name: 'HTML5', icon: 'SiHtml5' },
    { name: 'CSS3', icon: 'SiCss3' },
    { name: 'Tailwind CSS', icon: 'SiTailwindcss' },
    { name: 'Bootstrap', icon: 'SiBootstrap' },
    { name: 'Responsive Web Design', icon: 'MdDevices' }
  ],
  Backend: [
    { name: 'Node.js', icon: 'SiNodedotjs' },
    { name: 'Express.js', icon: 'SiExpress' },
    { name: 'Django', icon: 'SiDjango' },
    { name: 'REST APIs', icon: 'TbApi' }
  ],
  Databases: [
    { name: 'MongoDB', icon: 'SiMongodb' },
    { name: 'MongoDB Atlas', icon: 'SiMongodb' },
    { name: 'MySQL', icon: 'SiMysql' },
    { name: 'PostgreSQL', icon: 'SiPostgresql' }
  ],
  'Tools & Platforms': [
    { name: 'Git', icon: 'SiGit' },
    { name: 'GitHub', icon: 'SiGithub' },
    { name: 'VS Code', icon: 'VscVscode' },
    { name: 'Postman', icon: 'SiPostman' },
    { name: 'Render', icon: 'SiRender' },
    { name: 'Vercel', icon: 'SiVercel' },
    { name: 'Orange Data Mining', icon: 'TbChartDots3' }
  ],
  'CS Fundamentals': [
    { name: 'OOP', icon: 'LuBoxes' },
    { name: 'DBMS', icon: 'LuDatabase' },
    { name: 'Data Structures', icon: 'LuBinary' }
  ]
};

export const fallbackExperience = [
  {
    _id: 'e1',
    role: 'Member',
    company: 'Incubation Center, D. Y. Patil College of Engineering & Innovation',
    location: 'Varale, Pune',
    type: 'Active Member',
    startDate: '2025',
    endDate: null,
    responsibilities: [
      'Take part in planning, development and testing of software solutions',
      'Help deploy applications to cloud platforms',
      'Work on real-world project requirements in a collaborative, innovation-driven team'
    ],
    order: 1
  },
  {
    _id: 'e2',
    role: 'Full Stack Web Development Intern',
    company: 'SUMAGO INFOTECH',
    location: 'Pune, India',
    type: 'Internship',
    startDate: 'June 2024',
    endDate: 'July 2024',
    responsibilities: [
      'Built responsive web interfaces with React.js, HTML5, CSS3 and JavaScript',
      'Integrated backend services using Node.js and MongoDB',
      'Tested and validated APIs using Postman',
      'Practised full-stack development and debugging'
    ],
    order: 2
  }
];

export const fallbackEducation = [
  {
    _id: 'ed1',
    degree: 'T.E. in Computer Engineering (2nd Year)',
    institution: 'D. Y. Patil College of Engineering & Innovation, Varale, Pune',
    board: 'Savitribai Phule Pune University (SPPU)',
    startYear: '2025',
    endYear: '2028 (Expected)',
    expected: true,
    percentage: '',
    showPercentage: false,
    order: 1
  },
  {
    _id: 'ed2',
    degree: 'Diploma in Computer Engineering',
    institution: 'Samarth Polytechnic, Belhe',
    board: 'MSBTE',
    startYear: '2022',
    endYear: '2025',
    expected: false,
    percentage: '89.88%',
    showPercentage: true,
    order: 2
  },
  {
    _id: 'ed3',
    degree: 'HSC (Science)',
    institution: 'Shri Belheshwar Vidya Mandir, Belhe',
    board: 'Maharashtra State Board',
    startYear: '2021',
    endYear: '2023',
    expected: false,
    percentage: '60.83%',
    showPercentage: false,
    order: 3
  },
  {
    _id: 'ed4',
    degree: 'SSC',
    institution: 'Shrimati Indira Gandhi High School, Ranmala',
    board: 'Maharashtra State Board',
    startYear: '2020',
    endYear: '2021',
    expected: false,
    percentage: '97.00%',
    showPercentage: true,
    order: 4
  }
];

export const fallbackCertificates = [
  {
    _id: 'c1',
    title: 'Annual Residential Summer School - Technical & Soft Skill Upgradation',
    program: 'Kiran Girls Scholarship and Mentoring Program',
    issuer: 'Persistent Foundation (with I4C & M-CAD Solutions)',
    awardType: 'Certificate of Distinguished Appreciation',
    recipient: 'Davghat Puja . A',
    issueDate: 'Summer 2026',
    location: 'Persistent Systems, Hinjawadi Office, Pune',
    description:
      'In recognition of successful completion of 5-days Annual Residential Summer School of 2026 focusing on Technical and Soft Skill Upgradation organized by the Persistent Foundation in association with I4C & M-CAD Solutions held at Persistent Systems, Hinjawadi Office.',
    signatories: ['Sonali Deshpande (Chairperson, Persistent Foundation)'],
    tags: ['Technical Upgradation', 'Soft Skills', 'Persistent Systems', 'Residential School', 'I4C', 'M-CAD Solutions'],
    category: 'Scholarship & Mentoring',
    imageUrl: '/certificates/kiran-girls-scholarship-summer-school.jpg',
    featured: true,
    order: 1
  },
  {
    _id: 'c2',
    title: 'Kiran Scholars Annual Summer / Winter Training Program',
    program: 'Kiran Girls Scholarship and Mentoring Program',
    issuer: 'Persistent Foundation',
    awardType: 'Certificate of Appreciation',
    recipient: 'Puja Davghat',
    issueDate: 'February 23–27, 2025-26',
    location: 'Persistent Systems, Vedas Complex, Hinjewadi, Pune',
    description:
      'In recognition of successfully completing 5 days Kiran Scholars Annual Summer / Winter Training Program focusing on Technical and Soft Skills Capacity Building, held at Persistent Systems, Vedas Complex, Hinjewadi, Pune.',
    signatories: ['Sonali Deshpande (Founder Trustee & Chairperson, Persistent Foundation)'],
    tags: ['Capacity Building', 'Technical Skills', 'Soft Skills', 'Persistent Foundation', 'Mentorship'],
    category: 'Scholarship & Mentoring',
    imageUrl: '/certificates/kiran-scholars-winter-training.jpg',
    featured: true,
    order: 2
  },
  {
    _id: 'c3',
    title: 'Selection as Member of Incubation Centre (Full Stack Development)',
    program: 'Incubation Centre of DYPCOEI',
    issuer: 'Dr. D. Y. Patil College of Engineering & Innovation (DYPCOEI)',
    awardType: 'Certificate of Appreciation',
    recipient: 'Puja Davghat',
    issueDate: '2025 - Present',
    location: 'Varale Campus, Talegaon / Pune',
    description:
      'Congratulations on your Selection as a Member of the Incubation Centre of DYPCOEI, with Practical Exposure in Full Stack Development and Software Industry Practices. Recognized for Dedication, technical learning, and active participation in real-world development training and live projects. Awarded in Appreciation of Skill Development, Innovation, and Professional Growth in Software Development.',
    signatories: [
      'Mr. Swami Panjala (In-Charge of Incubation Centre)',
      'Dr. Alpana Adsul (HOD - Computer Engineering)',
      'Dr. Suresh Mali (Principal - DYPCOEI)'
    ],
    tags: ['Full Stack Development', 'Incubation Centre', 'Software Industry Practices', 'Live Projects', 'DYPCOEI'],
    category: 'Engineering & Incubation',
    imageUrl: '/certificates/dypcoei-incubation-center.jpg',
    featured: true,
    order: 3
  },
  {
    _id: 'c4',
    title: "SEVATHON '26 - Social-Impact Hackathon",
    program: 'SevaFest 2026 (International Volunteer Year 2026)',
    issuer: 'Seva Sahayog Foundation',
    awardType: 'Certificate of Participation',
    recipient: 'Puja Davghat',
    issueDate: '14th February 2026',
    location: 'Pune, India',
    description:
      "Successfully participated in SEVATHON '26 - a social-impact hackathon organised as part of SevaFest held on 14th February 2026 celebrating International Volunteer Year 2026.",
    signatories: ['Seva Sahayog & IYV 26 Organizing Committee'],
    tags: ['Social Impact Hackathon', 'Rapid Prototyping', 'Team Problem Solving', 'SevaFest', 'IYV 2026'],
    category: 'Hackathons & Competitions',
    imageUrl: '/certificates/sevathon-hackathon-2026.jpg',
    featured: true,
    order: 4
  }
];

export const fallbackPublications = [
  {
    _id: 'pub1',
    title: 'Fashion Nest: AI-Driven Virtual Try-On, Trend Analysis, and Predictive Commerce',
    journal: 'International Journal of Research Publication and Reviews (IJRPR)',
    issn: '2582-7421',
    volume: 'Vol (6)',
    issue: 'Issue (4)',
    publicationDate: 'April 2025',
    pages: '4154-4165',
    authors: [
      'Davghat Puja Anil (Lead Author)',
      'Hadawale Purva Santosh',
      'Kunjir Dhanshri Sandip',
      'Choudhari Siddhi Nitin',
      'Prof. Nawale S.K. (Head of Department)'
    ],
    department: 'Department of Computer Engineering, Samarth Rural Educational Institute Polytechnic Belhe, Pune, India',
    abstract:
      'The rapid advancement of e-commerce has significantly reshaped business operations, utilizing cutting-edge digital tools to enable efficient online buying and selling. FashionNest is conceptualized as a forward-thinking online fashion retail platform developed through a structured research-driven approach. A core element involves the use of AI-driven technologies for analyzing fashion trends and delivering personalized recommendations. Key innovations include an AI-driven Virtual Try-On simulating realistic try-ons using Convolutional Neural Networks (CNNs), an Intelligent Price Prediction Model using Linear Regression & RNNs to anticipate market sales and pricing trends, tailored collaborative filtering recommendations, an interactive Streamlit-based interface, and mobile-first responsive architecture.',
    keywords: [
      'Fashion Trends',
      'Style Inspiration',
      'Outfit Ideas',
      'Virtual Try-On',
      'Convolutional Neural Networks (CNN)',
      'Recurrent Neural Network (RNN)',
      'Predictive Commerce',
      'Artificial Intelligence in Fashion'
    ],
    keyHighlights: [
      '1st Author Paper published in peer-reviewed International Journal (ISSN 2582-7421)',
      'Engineered realistic AI Virtual Try-On simulating garments on body points using CNNs',
      'Constructed Intelligent Price Prediction and sales forecasting models using Linear Regression & RNNs',
      'Developed Streamlit and full-stack interactive product & analytics interfaces'
    ],
    journalUrl: 'https://www.ijrpr.com',
    pdfUrl: '/publications/FashionNest-IJRPR-Apr2025.pdf',
    order: 1
  },
  {
    _id: 'pub2',
    title: 'Fashion Nest: Innovative Online Fashion Platform & Consumer Experience Design',
    journal: 'International Journal of Research Publication and Reviews (IJRPR)',
    issn: '2582-7421',
    volume: 'Vol (5)',
    issue: 'Issue (11)',
    publicationDate: 'November 2024',
    pages: '4191-4194',
    authors: [
      'Kunjir Dhanshri Sandip',
      'Hadawale Purva Santosh',
      'Davghat Puja Anil',
      'Choudhari Siddhi Nitin',
      'Prof. Nawale S.K.'
    ],
    department: 'Department of Computer Engineering, Samarth Rural Educational Institute Polytechnic Belhe, Pune, India',
    abstract:
      'The rapid evolution of e-commerce has transformed traditional business models by leveraging advanced digital technologies to facilitate seamless trading of goods and services. The Fashion Nest project aims to create an innovative online fashion shopping platform employing a comprehensive research methodology. It evaluates existing e-commerce systems, customer behavior patterns, and market demands, developing AI algorithms for trend analysis, personalized navigation, interactive search, drag-and-drop shopping carts, and dynamic styling advice to empower consumers to make informed choices.',
    keywords: [
      'Fashion Trends',
      'Style Inspiration',
      'Outfit Ideas',
      'Fashion Tips',
      'Wardrobe Essentials',
      'E-Commerce Optimization'
    ],
    keyHighlights: [
      'Co-Authored research published in International Journal of Research Publication and Reviews',
      'Comprehensive study on fashion retail digital transformation and user engagement',
      'Researched AI-driven personalization, interactive filtering, and dynamic shopping carts'
    ],
    journalUrl: 'https://www.ijrpr.com',
    pdfUrl: '/publications/FashionNest-IJRPR-Nov2024.pdf',
    order: 2
  }
];


