export type SectionId =
  | 'hero'
  | 'story'
  | 'education'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'terminal'
  | 'contact'
  | 'scrapbook';

export interface NavItem {
  id: SectionId;
  label: string;
  index: string;
}

export interface StoryMemoryPhoto {
  id: string;
  title: string;
  dateLabel: string;
  place: string;
  story: string;
  reflection: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface JourneyChapter {
  id: 'school' | 'higher-sec' | 'bca' | 'mca';
  stepNumber: string;
  shortLabel: string;
  eraLabel: string;
  title: string;
  institution: string;
  locationLabel: string;
  period: string;
  metricBadge: string;
  status: string;
  summary: string;
  narrativeParagraphs: string[];
  quote: string;
  photoSrc?: string;
  photoCaption: string;
  highlights: string[];
  coordinates: {
    lat: number;
    lng: number;
    zoom: number;
  };
  mapQuery: string;
  googleMapsUrl: string;
  storyPageTitle: string;
  storyPageSubtitle: string;
  storyPageIntro: string;
  memories: StoryMemoryPhoto[];
}

export interface AchievementMilestone {
  id: string;
  code: string;
  title: string;
  caption: string;
  detail: string;
  tag: string;
  photoSrc?: string;
  photoAlt?: string;
  pixelIcon: 'crown' | 'mic' | 'flask' | 'trophy' | 'palette' | 'spark' | 'code' | 'compass';
}

export interface StoryChapterBlock {
  id: 'chapter-01' | 'chapter-02' | 'chapter-03';
  chapterNumber: string;
  label: string;
  title: string;
  subtitle: string;
  period: string;
  narrative: string;
  milestones: AchievementMilestone[];
  linkedJourneyId?: JourneyChapter['id'];
}

export type ScrapbookFolderId =
  | 'all'
  | 'school'
  | 'devagiri'
  | 'kozhikode'
  | 'rajagiri'
  | 'wayanad';

export interface ScrapbookFolder {
  id: ScrapbookFolderId;
  label: string;
}

export interface PolaroidItem {
  id: string;
  folderId: Exclude<ScrapbookFolderId, 'all'>;
  caption: string;
  tag: string;
  place: string;
  story: string;
  note: string;
  tiltDeg: number;
  tapeAngle: number;
  dateLabel: string;
  imageSrc?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  storyNote: string;
  bullets: string[];
  tags: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  previewType: 'mediblock' | 'hostelhive' | 'fitness';
  isFeatured?: boolean;
}

export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  role: string;
  badge: string;
  periodNote: string;
  storyIntro: string;
  bullets: string[];
  certificateUrl?: string;
  certificateLabel?: string;
  linkedinPostUrl?: string;
  linkedinPostLabel?: string;
}

export interface SkillItemDetail {
  name: string;
  categoryTag: string;
  story: string;
  usedIn: string;
}

export interface SkillGroup {
  id: 'programming-web' | 'foundations-tools' | 'soft-skills' | 'languages';
  code: string;
  title: string;
  shortTab: string;
  description: string;
  items: SkillItemDetail[];
}

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  category: string;
  story: string;
}

export const PORTFOLIO_IDENTITY = {
  brandName: 'Lakshmi R.',
  monogram: 'LR',
  fullName: 'Lakshmi R.',
  roleLine: 'MCA Student · Aspiring Software Developer',
  location: 'Kerala, India',
  phone: '7012975722',
  email: 'lakshmirajikumar005@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/lakshmi-r14/',
  linkedinHandle: 'linkedin.com/in/lakshmi-r14',
  githubUrl: 'https://github.com/lakshmi-r14',
  githubHandle: 'github.com/lakshmi-r14',
  resumePdfUrl: '/Lakshmi_R_Resume.pdf',
  resumeFileName: 'Lakshmi_R_Resume.pdf',
  formspreeEndpoint: '',
  headlineLine1: 'Curiosity builds.',
  headlineLine2: 'Code creates.',
  headlineLine3: 'Possibilities evolve.',
  tagline: 'Not just learning technology. Exploring what it can create.',
  intro:
    'I am a first-year Master of Computer Applications (MCA) student at Rajagiri College of Social Sciences, Kochi, with foundations in C, Python, HTML, CSS, Django, DBMS, and Data Structures — eager to build practical software and grow thoughtfully in the IT industry.',
  manifestoText:
    'From curiosity to code, one challenge at a time. Every milestone left a quiet mark — a school badge that taught me courage, a science classroom that rewarded patience, a coastal town that taught me to build, and new chapters ahead in Kochi.',
  closingQuote: 'Still learning. Still building. Always exploring.',
};

export const HERO_PORTRAIT: PolaroidItem = {
  id: 'hero-portrait-terracotta',
  folderId: 'devagiri',
  caption: 'Lakshmi R.',
  tag: 'PORTRAIT',
  place: 'Kerala, India',
  story:
    'MCA postgraduate student at Rajagiri College of Social Sciences, Kochi — blending computer science foundations with calm curiosity.',
  note: 'Press Escape or click outside to close.',
  tiltDeg: 0,
  tapeAngle: 0,
  dateLabel: '2026',
  imageSrc: '/lakshmi-garden.jpg',
  imageAlt: 'Lakshmi R. smiling warmly outdoors in a terracotta embroidered kurta',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'story', index: '01', label: 'Story' },
  { id: 'education', index: '02', label: 'Education' },
  { id: 'projects', index: '03', label: 'Projects' },
  { id: 'experience', index: '04', label: 'Experience' },
  { id: 'skills', index: '05', label: 'Skills' },
  { id: 'contact', index: '06', label: 'Contact' },
  { id: 'scrapbook', index: '07', label: 'Scrapbook' },
];

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'school',
    stepNumber: '01',
    shortLabel: '10th · Ponnani',
    eraLabel: '10th Standard · Schooling',
    title: 'Where my voice first found a stage',
    institution: 'Bharathiya Vidya Bhavan, Vikas Vidyalaya, Ponnani, Nadakkavu',
    locationLabel: 'Nadakkavu, Ponnani · Malappuram',
    period: 'Up to 10th Standard',
    metricBadge: 'School Captain',
    status: 'Foundation',
    summary:
      'Served as School Captain in 10th Standard alongside district-level English and Hindi recitation prizes, stage anchoring, and arts participation.',
    narrativeParagraphs: [
      'Being chosen as School Captain taught me steadiness, early responsibility, and how trust is built through small consistent actions.',
      'Recitations and school anchoring helped me overcome stage fear and express ideas clearly.',
    ],
    quote: '“The stage taught me how to speak; being School Captain taught me how to listen.”',
    photoSrc: '/l.jpeg',
    photoCaption: 'School Captain Days',
    highlights: [
      'Served as School Captain in 10th Standard',
      'First Prize — District-Level English Recitation',
      'Third Prize — District-Level Hindi Recitation',
      'Second Prize — District-Level Modelling',
    ],
    coordinates: { lat: 10.82161, lng: 76.01718, zoom: 15 },
    mapQuery: 'Bharatiya Vidya Bhavan Vikas Vidyalaya Ponnani Nadakkavu Kerala',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bharatiya+Vidya+Bhavan+Vikas+Vidyalaya+Ponnani+Nadakkavu+Kerala',
    storyPageTitle: 'School Days at Bhavan’s',
    storyPageSubtitle: 'Bharathiya Vidya Bhavan, Vikas Vidyalaya · Ponnani, Nadakkavu',
    storyPageIntro:
      'Morning assemblies, district-level recitation stages, and the pride of wearing the School Captain badge.',
    memories: [
      {
        id: 'sch-01',
        title: 'The School Captain Badge',
        dateLabel: '10th Standard',
        place: 'Bhavan’s Vikas Vidyalaya, Nadakkavu',
        story:
          'Walking onto the assembly ground as School Captain taught me steadiness, responsibility, and care for others.',
        reflection: 'First step into leadership.',
        imageSrc: '/l.jpeg',
        imageAlt: 'Lakshmi during her School Captain days',
      },
      {
        id: 'sch-02',
        title: 'A Stage, A Voice & District Prizes',
        dateLabel: 'Arts & Recitation',
        place: 'School & District-Level Stages',
        story:
          'First Prize in District-Level English Recitation, Third Prize in District-Level Hindi Recitation, Second Prize in Modelling, and active anchoring.',
        reflection: 'Confidence grows every time you step forward.',
        imageSrc: '/dance.jpeg',
        imageAlt: 'Stage performance and arts memory',
      },
      {
        id: 'sch-03',
        title: 'Last Bell & Classmates',
        dateLabel: 'Farewell Chapter',
        place: 'Ponnani Campus',
        story:
          'Corridor walks, shared notes, and friendships carried forward into new chapters.',
        reflection: 'Grateful for the people who started it with me.',
        imageSrc: '/clsp.jpeg',
        imageAlt: 'Classmates together during school farewell',
      },
    ],
  },
  {
    id: 'higher-sec',
    stepNumber: '02',
    shortLabel: 'Plus Two · Kadakkassery',
    eraLabel: 'Higher Secondary · Science',
    title: 'Quiet discipline & a 97.8% milestone',
    institution: 'Ideal English Higher Secondary School, Kadakkassery',
    locationLabel: 'Kadakkassery · Malappuram',
    period: '2021 – 2023',
    metricBadge: '97.8% · Science',
    status: 'Higher Secondary',
    summary:
      'Science stream under the Kerala State Board — steady dedication across both classroom and online learning eras, scoring 97.8%.',
    narrativeParagraphs: [
      'Two focused years blending classroom intensity with the adaptability required during online classes.',
      'Scoring 97.8% in the Kerala State Board Science stream confirmed the value of consistent effort.',
    ],
    quote: '“Discipline felt lighter once I realised I was building a future I genuinely cared about.”',
    photoSrc: '/idl.jpg',
    photoCaption: 'Kadakkassery Chapter',
    highlights: [
      'Science Stream · Kerala State Board',
      'Scored 97.8% aggregate',
      'Adapted across classroom & online learning eras',
    ],
    coordinates: { lat: 10.85099, lng: 75.99647, zoom: 15 },
    mapQuery: 'Ideal English Higher Secondary School Kadakassery Kerala',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Ideal+English+Higher+Secondary+School+Kadakassery+Kerala',
    storyPageTitle: 'Two Years in Kadakkassery',
    storyPageSubtitle: 'Ideal English Higher Secondary School · Science Stream',
    storyPageIntro:
      'Early mornings, handwritten formulas, lockdown video calls, and seeing 97.8% appear on results day.',
    memories: [
      {
        id: 'hs-01',
        title: 'Two Years, A Thousand Memories',
        dateLabel: 'Plus One – Plus Two · 2021–2023',
        place: 'Ideal English HSS, Kadakkassery',
        story:
          'Classroom moments, school celebrations, exams, and friendships that shaped an unforgettable chapter.',
        reflection: 'Growing, learning, and staying steady.',
        imageSrc: '/schooll.jpeg',
        imageAlt: 'Memories at Ideal English Higher Secondary School',
      },
      {
        id: 'hs-02',
        title: 'The Online Class Era',
        dateLabel: 'Lockdown Days',
        place: 'Home · Kadakkassery',
        story:
          'Classroom benches turned into screens — teaching resilience and adaptability.',
        reflection: 'An unusual era turned into lasting memories.',
        imageSrc: '/onl.jpeg',
        imageAlt: 'Online class memories from higher secondary',
      },
      {
        id: 'hs-03',
        title: '97.8% — Results Day',
        dateLabel: '2023',
        place: 'Kerala State Board',
        story:
          'Seeing 97.8% on the screen brought proud smiles and excitement for Computer Science ahead.',
        reflection: 'Quiet effort speaks loudly.',
        imageSrc: '/12.jpeg',
        imageAlt: 'Higher secondary milestone photograph',
      },
    ],
  },
  {
    id: 'bca',
    stepNumber: '03',
    shortLabel: 'BCA · Devagiri',
    eraLabel: 'Bachelor of Computer Applications',
    title: 'Code, campus hills & fourth rank',
    institution: "St. Joseph's College (Autonomous), Devagiri, Kozhikode",
    locationLabel: 'Devagiri · Kozhikode, Kerala',
    period: '2023 – 2026',
    metricBadge: '4th Rank · 8.79 CGPA',
    status: 'Undergraduate',
    summary:
      'Three formative years mastering CS fundamentals, winning the college-level Logo Designing Competition, building MediBlock, and graduating with 4th Rank (8.79 CGPA).',
    narrativeParagraphs: [
      'Inside Devagiri’s campus, I built foundations in C, Python, DBMS, Data Structures, HTML, and CSS — while exploring design and TechFest coordination.',
      'Graduating in July 2026 with 8.79/10 CGPA and 4th Rank marked a proud milestone.',
    ],
    quote: '“Devagiri taught me how to think in code; Kozhikode’s coast taught me how to breathe.”',
    photoSrc: '/cover.jpeg',
    photoCaption: 'Graduation · 4th Rank',
    highlights: [
      '4th Rank · 8.79 / 10 CGPA (July 2026)',
      'Winner — College-level Logo Designing Competition',
      'Sponsorship Team — CS Department TechFest',
      'Developed MediBlock — Blockchain Hospital System',
    ],
    coordinates: { lat: 11.2653, lng: 75.836, zoom: 15 },
    mapQuery: "St. Joseph's College Devagiri Kozhikode Kerala",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=St.+Joseph's+College+Devagiri+Kozhikode+Kerala",
    storyPageTitle: 'Devagiri & The Coast',
    storyPageSubtitle: "St. Joseph's College (Autonomous), Devagiri · Kozhikode (2023–2026)",
    storyPageIntro:
      'Green hills, coding labs, TechFest adrenaline, winning a logo design contest, and graduating with Fourth Rank.',
    memories: [
      {
        id: 'bca-01',
        title: 'Where Code Met The Coast',
        dateLabel: '2023 – 2026',
        place: 'Kozhikode Beach & Devagiri',
        story:
          'Three years of learning, friendships, and coastal sunsets after intense lab hours.',
        reflection: 'A forever kind of chapter.',
        imageSrc: '/kobeach.jpeg',
        imageAlt: 'Memories by Kozhikode Beach',
      },
      {
        id: 'bca-02',
        title: 'Friends Who Became Family',
        dateLabel: '2023 – 2026',
        place: 'Devagiri, Kozhikode',
        story:
          'Ordinary college days became lasting stories and friendships I still cheer for.',
        reflection: 'Different paths, one shared chapter.',
        imageSrc: '/frnds_k.jpeg',
        imageAlt: 'College friends at Devagiri',
      },
      {
        id: 'bca-03',
        title: 'Logo Design Win & TechFest Rush',
        dateLabel: 'CS Department',
        place: 'Devagiri College',
        story:
          'Turning rough sketches into a winning college-level logo design, and supporting the CS TechFest Sponsorship Team.',
        reflection: 'Creativity meets execution.',
        imageSrc: '/p.jpeg',
        imageAlt: 'Logo design competition and TechFest memory',
      },
      {
        id: 'bca-04',
        title: 'Graduation Day — 4th Rank',
        dateLabel: 'July 2026',
        place: 'Devagiri College',
        story:
          'Graduating with 8.79/10 CGPA and securing 4th Rank.',
        reflection: 'Degree in hand, ready for Kochi.',
        imageSrc: '/graduation.jpeg',
        imageAlt: 'BCA Graduation Day at Devagiri College',
      },
    ],
  },
  {
    id: 'mca',
    stepNumber: '04',
    shortLabel: 'MCA · Rajagiri',
    eraLabel: 'Master of Computer Applications',
    title: 'New city, Class Rep & what comes next',
    institution: 'Rajagiri College of Social Sciences, Kochi',
    locationLabel: 'Kalamassery · Kochi, Kerala',
    period: '2026 – 2028',
    metricBadge: 'First Year · 1st Sem CR',
    status: 'Current Chapter',
    summary:
      'Currently pursuing MCA (First Year) in Kochi — serving as First Semester Class Representative and building toward software development roles.',
    narrativeParagraphs: [
      'Stepping up as First Semester Class Representative sharpened coordination between classmates and faculty.',
      'Our phone-free social camp in Wayanad became an unforgettable reset — replacing notifications with teamwork and genuine presence.',
    ],
    quote: '“Still learning. Still building. Always exploring.”',
    photoSrc: '/lakshmi-garden.jpg',
    photoCaption: 'Rajagiri Chapter',
    highlights: [
      'MCA First Year · 2026–2028',
      'First Semester Class Representative',
      'Wayanad Social Camp — zero phones, pure presence',
      'Building software projects & CS depth',
    ],
    coordinates: { lat: 10.0525, lng: 76.3148, zoom: 15 },
    mapQuery: 'Rajagiri College of Social Sciences Kalamassery Kochi Kerala',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rajagiri+College+of+Social+Sciences+Kalamassery+Kochi+Kerala',
    storyPageTitle: 'The Rajagiri Chapter',
    storyPageSubtitle: 'Rajagiri College of Social Sciences · Kochi (2026–2028)',
    storyPageIntro:
      'Postgraduate life in Kochi — Class Representative duties, Wayanad social camp, and building what comes next.',
    memories: [
      {
        id: 'mca-01',
        title: 'First Morning in the Garden',
        dateLabel: 'MCA · Year 01',
        place: 'Rajagiri College of Social Sciences, Kochi',
        story:
          'Stepping into postgraduate life grounded in gratitude and curiosity.',
        reflection: 'New beginnings in Kochi.',
        imageSrc: '/lakshmi-garden.jpg',
        imageAlt: 'Lakshmi smiling beside garden plants at Rajagiri',
      },
      {
        id: 'mca-02',
        title: 'Wayanad Social Camp — No Phones',
        dateLabel: 'Semester 01',
        place: 'Wayanad Hills, Kerala',
        story:
          'No phones, just teamwork, genuine conversations, and lessons no screen could teach.',
        reflection: 'Pure presence under misty hills.',
        imageSrc: '/wayanad.jpeg',
        imageAlt: 'Wayanad social camp memory',
      },
      {
        id: 'mca-03',
        title: 'First Semester Class Representative',
        dateLabel: 'Semester 01 · Leadership',
        place: 'MCA Classroom, Rajagiri',
        story:
          'Bridging classmates and faculty and keeping everyone connected.',
        reflection: 'Leadership built on empathy.',
        imageSrc: '/cr.jpeg',
        imageAlt: 'Class representative memory at Rajagiri',
      },
      {
        id: 'mca-04',
        title: 'Evenings Across Kochi',
        dateLabel: '2026 – 2028',
        place: 'Kochi, Kerala',
        story:
          'New streets, post-lecture coffee, and brainstorming what to build next.',
        reflection: 'More stories ahead.',
        imageSrc: '/eve.jpeg',
        imageAlt: 'Evening in Kochi',
      },
    ],
  },
];

export const ACHIEVEMENT_CHAPTERS: StoryChapterBlock[] = [
  {
    id: 'chapter-01',
    chapterNumber: 'CHAPTER 01',
    label: 'ORIGINS',
    title: 'The Beginning',
    subtitle: 'School leadership, stage prizes & science consistency',
    period: 'School · Higher Secondary',
    narrative:
      'Every journey has an opening frame. It started with early leadership as School Captain, district-level recitation stages, and steady consistency through Higher Secondary Science (97.8%).',
    linkedJourneyId: 'school',
    milestones: [
      {
        id: 'm-captain',
        code: '01.A',
        title: 'School Captain — 10th Standard',
        caption: 'Bhavan’s Vikas Vidyalaya, Ponnani',
        detail:
          'Served as School Captain in 10th Standard, demonstrating early leadership, coordination, and dependability.',
        tag: 'Leadership',
        photoSrc: '/l.jpeg',
        photoAlt: 'School Captain memory',
        pixelIcon: 'crown',
      },
      {
        id: 'm-eng-rec',
        code: '01.B',
        title: 'District-Level English Recitation — 1st Prize',
        caption: 'Stage & Expression',
        detail:
          'Secured First Prize in District-Level English Recitation alongside active school anchoring and arts participation.',
        tag: 'Recitation',
        photoSrc: '/dance.jpeg',
        photoAlt: 'Stage and recitation memory',
        pixelIcon: 'mic',
      },
      {
        id: 'm-hin-rec',
        code: '01.C',
        title: 'District-Level Hindi Recitation — 3rd Prize',
        caption: 'Multilingual Voice',
        detail:
          'Earned Third Prize in District-Level Hindi Recitation, plus Second Prize in District-Level Modelling.',
        tag: 'District Award',
        pixelIcon: 'spark',
      },
      {
        id: 'm-sci',
        code: '01.D',
        title: 'Science Competition & 97.8% Board Score',
        caption: 'Higher Secondary · Kerala State Board',
        detail:
          'Participated in science competition activities during school and achieved 97.8% in Higher Secondary Science.',
        tag: 'Science',
        photoSrc: '/12.jpeg',
        photoAlt: 'Higher Secondary milestone',
        pixelIcon: 'flask',
      },
    ],
  },
  {
    id: 'chapter-02',
    chapterNumber: 'CHAPTER 02',
    label: 'BUILD',
    title: 'The Explorer',
    subtitle: 'Fourth Rank in BCA, design win & TechFest teamwork',
    period: '2023 – 2026 · Devagiri College',
    narrative:
      'Three years at St. Joseph’s College (Autonomous), Devagiri turned curiosity into technical craft — combining software coursework, a college-level logo design victory, and graduating with Fourth Rank.',
    linkedJourneyId: 'bca',
    milestones: [
      {
        id: 'm-bca',
        code: '02.A',
        title: 'BCA Academic Distinction — Fourth Rank',
        caption: 'Devagiri College · 8.79 / 10 CGPA',
        detail:
          'Graduated in July 2026 with a Bachelor of Computer Applications, securing 4th Rank and an 8.79 CGPA.',
        tag: 'Rank 04',
        photoSrc: '/graduation.jpeg',
        photoAlt: 'BCA Graduation Day',
        pixelIcon: 'trophy',
      },
      {
        id: 'm-logo',
        code: '02.B',
        title: 'Logo Designing Competition — Winner',
        caption: 'College-Level Victory',
        detail:
          'Winner of a college-level Logo Designing Competition, turning hand sketches into a clean identity.',
        tag: 'Design Win',
        photoSrc: '/p.jpeg',
        photoAlt: 'Logo design competition win',
        pixelIcon: 'palette',
      },
      {
        id: 'm-techfest',
        code: '02.C',
        title: 'CS Dept. TechFest Sponsorship Team',
        caption: 'Anchoring, Outreach & Teamwork',
        detail:
          'Contributed to the Sponsorship Team for the Computer Science Department TechFest alongside anchoring and campus activities.',
        tag: 'Community',
        photoSrc: '/frnds_k.jpeg',
        photoAlt: 'Devagiri college friends and activities',
        pixelIcon: 'compass',
      },
    ],
  },
  {
    id: 'chapter-03',
    chapterNumber: 'CHAPTER 03',
    label: 'EVOLVE',
    title: 'The Next Chapter',
    subtitle: 'MCA depth, real builds & growing as a developer',
    period: '2026 – 2028 · Rajagiri, Kochi',
    narrative:
      'Now pursuing MCA at Rajagiri College of Social Sciences, balancing First Semester Class Representative duties, real GitHub projects, and internships toward software development roles.',
    linkedJourneyId: 'mca',
    milestones: [
      {
        id: 'm-cr',
        code: '03.A',
        title: 'First Semester Class Representative',
        caption: 'MCA · Rajagiri College of Social Sciences',
        detail:
          'Coordinating communication between classmates and faculty across the opening semester of MCA.',
        tag: 'Leadership',
        photoSrc: '/cr.jpeg',
        photoAlt: 'Class representative memory',
        pixelIcon: 'crown',
      },
      {
        id: 'm-projects',
        code: '03.B',
        title: 'Software Projects & Internships',
        caption: 'MediBlock · Hostel Hive · Fitness Centre',
        detail:
          'Published hands-on repositories alongside recruitment coordination at EarlyJobs and content writing at Marpu Foundation.',
        tag: 'Engineering',
        pixelIcon: 'code',
      },
      {
        id: 'm-ambition',
        code: '03.C',
        title: 'Certifications & Future Growth',
        caption: 'Python Django · UI/UX · Flutter',
        detail:
          'Strengthening core CS fundamentals and web application development for upcoming challenges in the IT industry.',
        tag: 'Next Up',
        pixelIcon: 'spark',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mediblock',
    index: '01',
    title: 'MediBlock — Hospital Management System',
    category: 'Academic Project · Blockchain Technology',
    summary:
      'A blockchain-based hospital management system designed to support secure, immutable, and transparent management of patient health records.',
    storyNote:
      'Protecting sensitive healthcare data with privacy, integrity, and tamper-resistant storage.',
    bullets: [
      'Designed a blockchain-based hospital management architecture for patient health records.',
      'Applied secure and immutable storage concepts to prevent unauthorized modification.',
      'Focused on data privacy, integrity, and transparency across healthcare workflows.',
    ],
    tags: ['Blockchain', 'Healthcare Privacy', 'Immutable Records'],
    githubUrl: 'https://github.com/lakshmi-r14/mediblock',
    previewType: 'mediblock',
    isFeatured: true,
  },
  {
    id: 'hostel-hive',
    index: '02',
    title: 'Hostel Hive',
    category: 'Application Development',
    summary:
      'An application project built and published on GitHub — explore the repository for full source code, structure, and implementation details.',
    storyNote: 'Turning an everyday student-living need into a practical application.',
    bullets: [],
    tags: ['Application', 'GitHub Repository'],
    githubUrl: 'https://github.com/lakshmi-r14/HostelHive',
    previewType: 'hostelhive',
  },
  {
    id: 'fitness-centre',
    index: '03',
    title: 'Fitness Centre Website',
    category: 'Web Development',
    summary:
      'A responsive fitness centre website built and shared on GitHub — browse the repository to inspect the code and interface.',
    storyNote: 'Bringing clean web structure and visual clarity together on screen.',
    bullets: [],
    tags: ['Website', 'Web Development'],
    githubUrl: 'https://github.com/lakshmi-r14/Fitness_Centre',
    previewType: 'fitness',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'earlyjobs',
    index: '01',
    company: 'EarlyJobs Pvt. Ltd.',
    role: 'HR Recruiter Intern',
    badge: 'Recruitment & People',
    periodNote: 'Internship',
    storyIntro:
      'Hands-on coordination at the intersection of people, communication, and hiring timelines.',
    bullets: [
      'Conducted candidate interviews on behalf of client companies and supported recruitment activities.',
      'Coordinated recruitment processes for Star Health and Allied Insurance.',
      'Assisted in candidate hiring for HDFC Bank and Axis Bank roles.',
      'Managed candidate screening, interview scheduling, and follow-up activities.',
    ],
    certificateUrl: '/ej.pdf',
    certificateLabel: 'View Certificate',
  },
  {
    id: 'marpu',
    index: '02',
    company: 'Marpu Foundation',
    role: 'Content Writing Intern',
    badge: 'Writing & Communication',
    periodNote: 'Internship',
    storyIntro:
      'Translating organisational purpose into clear, thoughtful written communication.',
    bullets: [
      'Contributed to content creation and supported organisational communication through writing activities.',
      'Shared published work publicly via LinkedIn.',
    ],
    linkedinPostUrl: 'https://lnkd.in/p/gbCnEAZg',
    linkedinPostLabel: 'View LinkedIn Post',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-django',
    index: '01',
    title: 'Python Django Certification',
    category: 'Web Backend',
    story: 'Foundational backend workflows and web application structure with Python and Django.',
  },
  {
    id: 'cert-uiux',
    index: '02',
    title: 'UI/UX Designing Certification',
    category: 'Interface Design',
    story: 'Visual hierarchy, empathy-driven flows, and clean layout principles.',
  },
  {
    id: 'cert-flutter',
    index: '03',
    title: 'Flutter Certification',
    category: 'Mobile Foundations',
    story: 'Introduction to cross-platform mobile interface development.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming-web',
    code: '01',
    title: 'Programming & Web',
    shortTab: 'Programming & Web',
    description: 'Core languages and web technologies used to turn logic into clean interfaces.',
    items: [
      {
        name: 'C',
        categoryTag: 'Programming Language',
        story:
          'My first deep encounter with memory, control flow, and disciplined problem-solving underneath the surface.',
        usedIn: 'BCA & MCA Core Coursework',
      },
      {
        name: 'Python',
        categoryTag: 'Programming Language',
        story:
          'Clear, expressive, and natural for structuring ideas quickly — leading into Django certification.',
        usedIn: 'Academic Practice & Python Django Certification',
      },
      {
        name: 'HTML',
        categoryTag: 'Web Technology',
        story:
          'Structuring pages with clean semantic hierarchy so every section guides the reader naturally.',
        usedIn: 'Web Projects & Portfolio Architecture',
      },
      {
        name: 'CSS',
        categoryTag: 'Web Technology',
        story:
          'Where typography, balanced spacing, and subtle motion transform raw markup into a polished experience.',
        usedIn: 'Responsive UI Styling',
      },
      {
        name: 'Django (Basics)',
        categoryTag: 'Web Framework',
        story:
          'Where Python meets web applications — routing, templates, and structured backend thinking.',
        usedIn: 'Python Django Certification',
      },
    ],
  },
  {
    id: 'foundations-tools',
    code: '02',
    title: 'CS Fundamentals & Tools',
    shortTab: 'CS & Tools',
    description: 'Foundational concepts and everyday tools that keep work organized and visual.',
    items: [
      {
        name: 'Data Structures (Basics)',
        categoryTag: 'CS Fundamental',
        story:
          'Understanding how data organization shapes speed, clarity, and problem-solving discipline.',
        usedIn: 'BCA & MCA Core Curriculum',
      },
      {
        name: 'DBMS',
        categoryTag: 'Database Systems',
        story:
          'Turning real-world records into clean, structured, reliable relational models.',
        usedIn: 'Academic Database Coursework',
      },
      {
        name: 'MS Excel',
        categoryTag: 'Productivity Tool',
        story:
          'Organizing candidate pipelines, schedules, and tracking sheets during recruitment coordination.',
        usedIn: 'EarlyJobs Recruitment Internship',
      },
      {
        name: 'Canva',
        categoryTag: 'Design Tool',
        story:
          'Layout hierarchy and visual design — backed by winning a college-level Logo Designing Competition.',
        usedIn: 'Logo Design Win & TechFest Creatives',
      },
    ],
  },
  {
    id: 'soft-skills',
    code: '03',
    title: 'Soft Skills & Presence',
    shortTab: 'Soft Skills',
    description: 'Capabilities shaped on stages, in student leadership roles, and during internships.',
    items: [
      {
        name: 'Communication',
        categoryTag: 'Interpersonal',
        story:
          'Sharpened through district-level recitations, stage anchoring, candidate interviews, and writing.',
        usedIn: 'EarlyJobs, Marpu Foundation & Anchoring',
      },
      {
        name: 'Leadership',
        categoryTag: 'Ownership',
        story:
          'Practiced from School Captain in 10th Standard to First Semester Class Representative at Rajagiri.',
        usedIn: 'School Captain & MCA 1st Sem CR',
      },
      {
        name: 'Teamwork',
        categoryTag: 'Collaboration',
        story:
          'Proven in TechFest sponsorship coordination and the Wayanad social camp.',
        usedIn: 'CS TechFest & Social Camp',
      },
      {
        name: 'Problem Solving',
        categoryTag: 'Mindset',
        story:
          'Staying composed and analytical across technical challenges and event logistics.',
        usedIn: 'Projects & Campus Coordination',
      },
      {
        name: 'Time Management',
        categoryTag: 'Discipline',
        story:
          'Balancing academics (97.8% Higher Secondary, BCA 4th Rank) alongside internships and competitions.',
        usedIn: 'Academics & Internships',
      },
    ],
  },
  {
    id: 'languages',
    code: '04',
    title: 'Languages',
    shortTab: 'Languages',
    description: 'The languages I speak, write, present, and connect in.',
    items: [
      {
        name: 'English',
        categoryTag: 'Spoken & Written',
        story:
          'Used across district-level recitations, anchoring, writing, internships, and software development.',
        usedIn: 'Content Writing, Presentations & Tech',
      },
      {
        name: 'Malayalam',
        categoryTag: 'Spoken & Native',
        story:
          'My home language — carrying warmth, heritage, and natural connection across Kerala.',
        usedIn: 'Home & Everyday Conversations',
      },
    ],
  },
];

export const SCRAPBOOK_FOLDERS: ScrapbookFolder[] = [
  { id: 'all', label: 'All' },
  { id: 'school', label: 'School' },
  { id: 'devagiri', label: 'Devagiri' },
  { id: 'kozhikode', label: 'Kozhikode' },
  { id: 'rajagiri', label: 'Rajagiri' },
  { id: 'wayanad', label: 'Wayanad' },
];

export const SCRAPBOOK_POLAROIDS: PolaroidItem[] = [
  {
    id: 'scrap-grad-cover',
    folderId: 'devagiri',
    caption: 'convocation · 4th rank',
    tag: 'JULY 2026 · DEVAGIRI',
    place: 'Devagiri College',
    story:
      'Holding the BCA degree certificate with 8.79/10 CGPA and Fourth Rank — a milestone worth pausing for.',
    note: 'Convocation Ceremony.',
    tiltDeg: -1.5,
    tapeAngle: -4,
    dateLabel: 'July 2026',
    imageSrc: '/cover.jpeg',
    imageAlt: 'Lakshmi at her BCA convocation ceremony holding her degree certificate',
    featured: true,
  },
  {
    id: 'scrap-captain',
    folderId: 'school',
    caption: 'school captain days',
    tag: '10TH · PONNANI',
    place: 'Bhavan’s Vikas Vidyalaya',
    story:
      'Morning assemblies, responsibility, and the badge that first taught me quiet leadership.',
    note: 'School Chapter.',
    tiltDeg: 1.4,
    tapeAngle: 4,
    dateLabel: '10th Std',
    imageSrc: '/l.jpeg',
    imageAlt: 'Lakshmi during school captain days',
  },
  {
    id: 'scrap-stage',
    folderId: 'school',
    caption: 'stage & recitations',
    tag: 'DISTRICT PRIZES',
    place: 'School & District Stage',
    story:
      'First Prize in District-Level English Recitation, Third Prize in Hindi Recitation, Second Prize in Modelling, and anchoring.',
    note: 'Arts Era.',
    tiltDeg: -1.3,
    tapeAngle: -3,
    dateLabel: 'Arts',
    imageSrc: '/dance.jpeg',
    imageAlt: 'Stage performance memory',
  },
  {
    id: 'scrap-hs',
    folderId: 'school',
    caption: 'higher secondary',
    tag: 'KADAKKASSERY',
    place: 'Ideal English HSS',
    story:
      'Two focused years of Science leading to 97.8% in the Kerala State Board.',
    note: '2021–2023.',
    tiltDeg: 1.7,
    tapeAngle: 5,
    dateLabel: '97.8%',
    imageSrc: '/schooll.jpeg',
    imageAlt: 'Higher secondary school memories',
  },
  {
    id: 'scrap-online',
    folderId: 'school',
    caption: 'online class era',
    tag: 'LOCKDOWN DAYS',
    place: 'Home · Kerala',
    story:
      'Classrooms turned into screens and assemblies into video calls — learning resilience along the way.',
    note: 'Unforgettable era.',
    tiltDeg: -1.6,
    tapeAngle: -5,
    dateLabel: '2021',
    imageSrc: '/onl.jpeg',
    imageAlt: 'Online class era snapshot',
  },
  {
    id: 'scrap-beach',
    folderId: 'kozhikode',
    caption: 'kozhikode sunsets',
    tag: 'COASTAL HOURS',
    place: 'Kozhikode Beach',
    story:
      'Salt air and quiet horizons after long lab sessions and exams.',
    note: 'Devagiri years.',
    tiltDeg: 1.5,
    tapeAngle: 4,
    dateLabel: 'Kozhikode',
    imageSrc: '/kobeach.jpeg',
    imageAlt: 'Kozhikode Beach sunset memory',
  },
  {
    id: 'scrap-friends',
    folderId: 'devagiri',
    caption: 'devagiri crew',
    tag: 'BCA FRIENDS',
    place: 'Devagiri Campus',
    story:
      'Ordinary afternoons that turned into the memories I still smile about.',
    note: '2023–2026.',
    tiltDeg: -1.4,
    tapeAngle: -4,
    dateLabel: 'BCA',
    imageSrc: '/frnds_k.jpeg',
    imageAlt: 'Devagiri college friends',
  },
  {
    id: 'scrap-logo',
    folderId: 'devagiri',
    caption: 'logo win & techfest',
    tag: 'CS DEPARTMENT',
    place: 'Devagiri College',
    story:
      'Winning the college-level Logo Designing Competition and working with our CS TechFest sponsorship team.',
    note: 'Design meets teamwork.',
    tiltDeg: 1.6,
    tapeAngle: 5,
    dateLabel: 'TechFest',
    imageSrc: '/p.jpeg',
    imageAlt: 'Logo design win and TechFest memory',
  },
  {
    id: 'scrap-garden',
    folderId: 'rajagiri',
    caption: 'quiet morning · kochi',
    tag: 'MCA · RAJAGIRI',
    place: 'Rajagiri College, Kochi',
    story:
      'Stepping into postgraduate life in Kochi with calm focus and gratitude.',
    note: 'Current chapter.',
    tiltDeg: -1.2,
    tapeAngle: -3,
    dateLabel: '2026',
    imageSrc: '/lakshmi-garden.jpg',
    imageAlt: 'Lakshmi in the garden at Rajagiri',
  },
  {
    id: 'scrap-wayanad',
    folderId: 'wayanad',
    caption: 'wayanad — no phones',
    tag: 'SOCIAL CAMP',
    place: 'Wayanad Hills',
    story:
      'Zero notifications, teamwork, and real presence under misty skies.',
    note: 'Semester 01.',
    tiltDeg: 1.4,
    tapeAngle: 4,
    dateLabel: 'Sem 01',
    imageSrc: '/wayanad.jpeg',
    imageAlt: 'Wayanad social camp photo',
  },
  {
    id: 'scrap-cr',
    folderId: 'rajagiri',
    caption: 'first semester CR',
    tag: 'LEADERSHIP · MCA',
    place: 'Rajagiri Classroom',
    story:
      'Coordinating between classmates and faculty across the opening semester.',
    note: 'Class Rep.',
    tiltDeg: -1.5,
    tapeAngle: -4,
    dateLabel: 'Sem 01',
    imageSrc: '/cr.jpeg',
    imageAlt: 'Class representative memory at Rajagiri',
  },
  {
    id: 'scrap-kochi-eve',
    folderId: 'rajagiri',
    caption: 'evenings in kochi',
    tag: 'STILL UNFOLDING',
    place: 'Kochi, Kerala',
    story:
      'New streets, coffee runs, and brainstorming what to build next.',
    note: '2026–2028.',
    tiltDeg: 1.3,
    tapeAngle: 3,
    dateLabel: 'Kochi',
    imageSrc: '/eve.jpeg',
    imageAlt: 'Evening in Kochi',
  },
];
