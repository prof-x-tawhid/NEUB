import { NavMenuItem } from '../types/navigation';

export const IMAGES = {
  heroCampus: '/src/assets/images/hero_neub_campus_1798477552080.jpg',
  libraryStudy: '/src/assets/images/neub_library_study_1798477552325.jpg',
  cseLab: '/src/assets/images/neub_cse_lab_1798477552652.jpg',
  convocationHall: '/src/assets/images/neub_convocation_hall_1798477554173.jpg',
  campusCourtyard: '/src/assets/images/neub_campus_courtyard_1798477553294.jpg',
  mootCourtLaw: '/src/assets/images/neub_moot_court_law_1798477553160.jpg',
} as const;

export const UNIVERSITY_INFO = {
  name: 'North East University Bangladesh',
  shortName: 'NEUB',
  motto: 'Education with Innovation',
  established: 2012,
  city: 'Sylhet',
  country: 'Bangladesh',
  address: 'Telihaor, Sheikhghat, Sylhet-3100, Bangladesh',
  landline: '+880 02996631220',
  mobile: '+880 01755566994',
  emailPrimary: 'info@neub.edu.bd',
  emailSecondary: 'neubedu@gmail.com',
  emailVC: 'vc@neub.edu.bd',
  officialWebsite: 'https://www.neub.edu.bd/',
  admissionPortalUrl: 'https://admission.neu.ac.bd/',
  csePortalUrl: 'https://neubcse.org/',
  coordinates: { lat: 24.8917, lng: 91.8631 },
  officeHours: 'Sunday – Thursday, 9:00 AM – 5:00 PM (Verify holiday schedules)',
};

export const NAVIGATION_ITEMS: NavMenuItem[] = [
  {
    id: 'home',
    label: 'Home',
    route: { page: 'home' },
  },
  {
    id: 'about',
    label: 'About NEUB',
    route: { page: 'about', subSection: 'overview' },
    children: [
      {
        label: 'Overview',
        description: 'History, founding vision, and institutional profile since 2012',
        route: { page: 'about', subSection: 'overview' },
      },
      {
        label: 'Vision and Mission',
        description: 'Guiding ethos of Education with Innovation and core M1–M3 goals',
        route: { page: 'about', subSection: 'vision-mission' },
      },
      {
        label: 'Message from Vice Chancellor',
        description: 'Leadership perspective from the Office of the Vice-Chancellor',
        route: { page: 'about', subSection: 'vice-chancellor' },
      },
      {
        label: 'Administration',
        description: 'Academic and administrative offices serving the university',
        route: { page: 'about', subSection: 'administration' },
      },
      {
        label: 'Governing Bodies',
        description: 'Board of Trustees, Syndicate, and Academic Council governance',
        route: { page: 'about', subSection: 'governing-bodies' },
      },
      {
        label: 'Campus and Facilities',
        description: 'Computing labs, central library, moot court, and student zones',
        route: { page: 'about', subSection: 'campus-facilities' },
      },
    ],
  },
  {
    id: 'academics',
    label: 'Academics',
    route: { page: 'academics', subSection: 'faculties' },
    children: [
      {
        label: 'Faculties',
        description: 'Academic schools uniting business, engineering, law, and humanities',
        route: { page: 'academics', subSection: 'faculties' },
      },
      {
        label: 'Departments',
        description: 'Six specialized academic departments across undergraduate and graduate study',
        route: { page: 'academics', subSection: 'departments' },
      },
      {
        label: 'Undergraduate Programs',
        description: 'BBA, B.Sc. (Engg.) in CSE, B.A. (Hons.) in English, and LL.B. (Hons.)',
        route: { page: 'academics', subSection: 'undergraduate' },
      },
      {
        label: 'Postgraduate Programs',
        description: 'MBA, M.A. in English, LL.M., MDS, and Master of Public Health (MPH)',
        route: { page: 'academics', subSection: 'postgraduate' },
      },
      {
        label: 'Academic Calendar',
        description: 'Spring and Fall semester milestones and downloadable schedule guide',
        route: { page: 'academics', subSection: 'calendar' },
      },
      {
        label: 'Syllabus',
        description: 'Curriculum overviews and downloadable syllabus summaries',
        route: { page: 'academics', subSection: 'syllabus' },
      },
    ],
  },
  {
    id: 'admission',
    label: 'Admission',
    route: { page: 'admission', subSection: 'why-neub' },
    children: [
      {
        label: 'Why NEUB',
        description: 'Accessible quality higher education and modern facilities in Sylhet',
        route: { page: 'admission', subSection: 'why-neub' },
      },
      {
        label: 'Admission Requirements',
        description: 'SSC, HSC, O/A-Level GPA criteria and required document checklist',
        route: { page: 'admission', subSection: 'requirements' },
      },
      {
        label: 'Programs and Tuition Fees',
        description: 'Degree catalog, waiver structure, and official cost schedule links',
        route: { page: 'admission', subSection: 'programs-fees' },
      },
      {
        label: 'Scholarships',
        description: 'Merit-based and admission fair tuition fee waivers (30%–100%)',
        route: { page: 'admission', subSection: 'scholarships' },
      },
      {
        label: 'How to Apply',
        description: 'Step-by-step online and campus admission office instructions',
        route: { page: 'admission', subSection: 'how-to-apply' },
      },
      {
        label: 'Apply Online',
        description: 'Proceed to the official online admission portal',
        externalUrl: 'https://admission.neu.ac.bd/',
      },
    ],
  },
  {
    id: 'research',
    label: 'Research',
    route: { page: 'research' },
  },
  {
    id: 'campus-life',
    label: 'Campus Life',
    route: { page: 'campus-life' },
  },
  {
    id: 'news',
    label: 'News & Events',
    route: { page: 'news' },
  },
  {
    id: 'notices',
    label: 'Notices',
    route: { page: 'notices' },
  },
  {
    id: 'contact',
    label: 'Contact',
    route: { page: 'contact' },
  },
];

export interface Faculty {
  id: string;
  name: string;
  shortName: string;
  description: string;
  departmentSlugs: string[];
  image: string;
}

export interface Department {
  slug: string;
  name: string;
  shortCode: string;
  facultyId: string;
  facultyName: string;
  established?: string;
  overview: string;
  facilities: string[];
  externalPortalUrl?: string;
  externalPortalLabel?: string;
  image: string;
  programSlugs: string[];
  headOfficeNote: string;
}

export interface AcademicProgram {
  slug: string;
  title: string;
  shortTitle: string;
  level: 'Undergraduate' | 'Postgraduate';
  departmentSlug: string;
  departmentName: string;
  facultyName: string;
  durationNote: string;
  eligibilitySummary: string;
  curriculumHighlights: string[];
  careerPathways: string[];
  tuitionNote: string;
  syllabusFile?: {
    label: string;
    href: string;
  };
}

export const FACULTIES: Faculty[] = [
  {
    id: 'school-of-business',
    name: 'School of Business',
    shortName: 'Business',
    description:
      'Prepares ethical managers, financial analysts, and entrepreneurs through career-oriented undergraduate and graduate business degrees.',
    departmentSlugs: ['business-administration'],
    image: IMAGES.convocationHall,
  },
  {
    id: 'school-of-engineering',
    name: 'School of Engineering and Technology',
    shortName: 'Engineering & Tech',
    description:
      'Fosters computational thinking, software engineering, and hardware prototyping grounded in laboratory practice and ICT innovation.',
    departmentSlugs: ['computer-science-engineering'],
    image: IMAGES.cseLab,
  },
  {
    id: 'school-of-humanities',
    name: 'School of Humanities and Social Sciences',
    shortName: 'Humanities & Social Sciences',
    description:
      'Advances literary scholarship, linguistic mastery, public administration, and sustainable development research in Bangladesh.',
    departmentSlugs: ['english', 'development-studies'],
    image: IMAGES.libraryStudy,
  },
  {
    id: 'school-of-law',
    name: 'School of Law and Justice',
    shortName: 'Law & Justice',
    description:
      'Cultivates legal reasoning, constitutional literacy, and courtroom advocacy through structured undergraduate and master-level legal study.',
    departmentSlugs: ['law-and-justice'],
    image: IMAGES.mootCourtLaw,
  },
  {
    id: 'school-of-science',
    name: 'School of Science & Public Health',
    shortName: 'Public Health',
    description:
      'Addresses regional and national public health priorities through graduate training in epidemiology, health policy, and community health.',
    departmentSlugs: ['public-health'],
    image: IMAGES.heroCampus,
  },
];

export const DEPARTMENTS: Department[] = [
  {
    slug: 'computer-science-engineering',
    name: 'Department of Computer Science and Engineering (CSE)',
    shortCode: 'CSE',
    facultyId: 'school-of-engineering',
    facultyName: 'School of Engineering and Technology',
    established: '2012',
    overview:
      'Established alongside the university in 2012, the Department of Computer Science and Engineering provides core computing, algorithms, software systems, and hardware engineering education. The department actively organizes technical showcases and regional programming initiatives including the NEUB ICT Fest.',
    facilities: [
      'Desktop computing laboratories equipped with Core i5/i7 workstations',
      'Hardware and robotics prototyping lab (Arduino, Raspberry Pi kits)',
      'High-speed campus internet and dedicated CSE society project spaces',
    ],
    externalPortalUrl: 'https://neubcse.org/',
    externalPortalLabel: 'Visit NEUB CSE Department Portal',
    image: IMAGES.cseLab,
    programSlugs: ['bsc-cse'],
    headOfficeNote: 'Department Head & Faculty Directory: [Editable — Verify via neubcse.org or Registrar Office]',
  },
  {
    slug: 'business-administration',
    name: 'Department of Business Administration',
    shortCode: 'DBA',
    facultyId: 'school-of-business',
    facultyName: 'School of Business',
    overview:
      'The Department of Business Administration delivers analytical, leadership, and managerial training across accounting, finance, marketing, and human resource management for both undergraduate entrants and working professionals.',
    facilities: [
      'Multimedia lecture classrooms and seminar rooms',
      'NEUB Business Club case competition and career workshops',
      'Digital and print business reference collections in the Central Library',
    ],
    image: IMAGES.convocationHall,
    programSlugs: ['bba', 'mba-regular', 'mba-non-bba'],
    headOfficeNote: 'Department Head & Faculty Directory: [Editable — Verify via School of Business Office]',
  },
  {
    slug: 'english',
    name: 'Department of English',
    shortCode: 'ENG',
    facultyId: 'school-of-humanities',
    facultyName: 'School of Humanities and Social Sciences',
    overview:
      'The Department of English offers rigorous study in English literature, linguistics, critical theory, and academic communication, supporting students through the NEUB English Council and literary seminars.',
    facilities: [
      'Dedicated literary and linguistic reference holdings in the Central Library',
      'Seminar rooms for debate, presentation, and communication workshops',
      'Co-curricular engagement via the NEUB English Council and Debating Society',
    ],
    image: IMAGES.libraryStudy,
    programSlugs: ['ba-english', 'ma-english'],
    headOfficeNote: 'Department Head & Faculty Directory: [Editable — Verify via Department of English Office]',
  },
  {
    slug: 'law-and-justice',
    name: 'Department of Law and Justice',
    shortCode: 'LAW',
    facultyId: 'school-of-law',
    facultyName: 'School of Law and Justice',
    overview:
      'The Department of Law and Justice trains future advocates, legal researchers, and policy practitioners in statutory interpretation, jurisprudence, and constitutional and international law.',
    facilities: [
      'Moot court and legal advocacy practice sessions',
      'Statutory and law report collections in the university library',
      'Student legal awareness initiatives via the NEUB Law Students Forum',
    ],
    image: IMAGES.mootCourtLaw,
    programSlugs: ['llb-hons', 'llm'],
    headOfficeNote: 'Department Head & Faculty Directory: [Editable — Verify via School of Law and Justice Office]',
  },
  {
    slug: 'development-studies',
    name: 'Department of Development Studies and Public Administration',
    shortCode: 'DSPA',
    facultyId: 'school-of-humanities',
    facultyName: 'School of Humanities and Social Sciences',
    overview:
      'Focused on graduate education in socio-economic policy, governance, and sustainable development, the department equips professionals and researchers to address contemporary administrative and development challenges.',
    facilities: [
      'Graduate seminar rooms and policy research discussions',
      'Access to social science journals and library reading halls',
    ],
    image: IMAGES.campusCourtyard,
    programSlugs: ['mds'],
    headOfficeNote: 'Department Head & Faculty Directory: [Editable — Verify via Graduate Studies Office]',
  },
  {
    slug: 'public-health',
    name: 'Department of Public Health',
    shortCode: 'MPH',
    facultyId: 'school-of-science',
    facultyName: 'School of Science & Public Health',
    overview:
      'The Department of Public Health offers postgraduate education preparing healthcare professionals, researchers, and administrators to improve community health outcomes and health system planning.',
    facilities: [
      'Graduate public health seminars and research supervision',
      'Library digital and print health policy reference resources',
    ],
    image: IMAGES.heroCampus,
    programSlugs: ['mph'],
    headOfficeNote: 'Department Head & Faculty Directory: [Editable — Verify via Department of Public Health Office]',
  },
];

export const PROGRAMS: AcademicProgram[] = [
  {
    slug: 'bba',
    title: 'Bachelor of Business Administration (BBA)',
    shortTitle: 'BBA',
    level: 'Undergraduate',
    departmentSlug: 'business-administration',
    departmentName: 'Department of Business Administration',
    facultyName: 'School of Business',
    durationNote: 'Undergraduate Business Degree — Confirm official duration & credit structure with School of Business',
    eligibilitySummary:
      'Minimum GPA 2.50 in both SSC and HSC (or 2nd division), or combined GPA 6.00 with at least GPA 2.00 in one exam, or equivalent O/A-Level qualifications.',
    curriculumHighlights: [
      'Financial & Managerial Accounting, Microeconomics & Macroeconomics',
      'Principles of Management, Organizational Behavior & Business Law',
      'Marketing Management, Corporate Finance & Strategic Management',
      'Research Methodology and Supervised Organizational Internship / Project',
    ],
    careerPathways: [
      'Banking, Corporate Finance & Investment Analysis',
      'Brand Management, Marketing & Supply Chain Operations',
      'Entrepreneurship & Human Resource Leadership',
    ],
    tuitionNote:
      'Consult the NEUB Cost Schedule / Accounts Office for exact semester-wise tuition, admission fees, and applicable merit waivers (30%–100%).',
    syllabusFile: {
      label: 'Download Business Syllabus Outline (.txt)',
      href: '/resources/neub-business-syllabus-outline.txt',
    },
  },
  {
    slug: 'bsc-cse',
    title: 'B.Sc. (Engg.) in Computer Science and Engineering',
    shortTitle: 'B.Sc. (Engg.) in CSE',
    level: 'Undergraduate',
    departmentSlug: 'computer-science-engineering',
    departmentName: 'Department of Computer Science and Engineering (CSE)',
    facultyName: 'School of Engineering and Technology',
    durationNote: 'Undergraduate Engineering Degree — Confirm credit structure & duration via neubcse.org / Registrar',
    eligibilitySummary:
      'Minimum GPA 2.50 in both SSC and HSC with Science background (or equivalent O/A-Level qualifications; verify subject prerequisites with Admissions).',
    curriculumHighlights: [
      'Structured & Object-Oriented Programming, Data Structures & Algorithms',
      'Digital Logic Design, Computer Architecture & Embedded Robotics Labs',
      'Operating Systems, Computer Networks & Database Management Systems',
      'Software Engineering, Artificial Intelligence & Capstone Thesis Project',
    ],
    careerPathways: [
      'Software Engineering & Cloud Systems Architecture',
      'Data Science, Machine Learning & Cybersecurity',
      'Embedded Hardware, IoT Prototyping & Graduate Research',
    ],
    tuitionNote:
      'Verify interactive fee breakdowns via neubcse.org Cost Schedule or the NEUB Admission Office. Merit waivers of 30%–100% apply per university policy.',
    syllabusFile: {
      label: 'Download CSE Curriculum Summary (.txt)',
      href: '/resources/neub-cse-syllabus-outline.txt',
    },
  },
  {
    slug: 'ba-english',
    title: 'B.A. (Hons.) in English',
    shortTitle: 'B.A. (Hons.) in English',
    level: 'Undergraduate',
    departmentSlug: 'english',
    departmentName: 'Department of English',
    facultyName: 'School of Humanities and Social Sciences',
    durationNote: 'Undergraduate Honours Degree — Confirm official duration & credit structure with Department',
    eligibilitySummary:
      'Minimum GPA 2.50 in both SSC and HSC (or combined GPA 6.00 with minimum GPA 2.00 in either exam), or equivalent O/A-Level qualifications.',
    curriculumHighlights: [
      'Classical, Renaissance, Romantic, Victorian, and Modern English Literature',
      'Introduction to Linguistics, Phonetics & English Language Teaching (ELT)',
      'Literary Criticism, Postcolonial Studies & Academic Writing',
      'Research Paper and Oral Presentation Seminars',
    ],
    careerPathways: [
      'Higher Education Teaching & ELT Instruction',
      'Publishing, Journalism, Media & Editorial Communications',
      'Civil Service, Diplomacy & Corporate Communications',
    ],
    tuitionNote:
      'Refer to the official NEUB Admission Office for current B.A. (Hons.) per-credit tuition rates and available merit waivers.',
  },
  {
    slug: 'llb-hons',
    title: 'Bachelor of Laws — LL.B. (Hons.)',
    shortTitle: 'LL.B. (Hons.)',
    level: 'Undergraduate',
    departmentSlug: 'law-and-justice',
    departmentName: 'Department of Law and Justice',
    facultyName: 'School of Law and Justice',
    durationNote: 'Undergraduate Legal Degree — Confirm official duration & credit structure with Department',
    eligibilitySummary:
      'Minimum GPA 2.50 in both SSC and HSC (or combined GPA 6.00 with minimum GPA 2.00 in either exam), or equivalent O/A-Level qualifications.',
    curriculumHighlights: [
      'Jurisprudence, Constitutional Law of Bangladesh & Comparative Law',
      'Law of Contract, Tort, Criminal Law (Penal Code) & Evidence',
      'Civil & Criminal Procedure, Land Laws & Drafting / Conveyancing',
      'Public International Law, Human Rights & Moot Court Advocacy',
    ],
    careerPathways: [
      'Legal Practice at District Courts & Supreme Court Bar',
      'Judicial Service Preparation & Corporate Legal Counsel',
      'Human Rights Advocacy & Policy Research',
    ],
    tuitionNote:
      'Refer to the official NEUB Cost Schedule and Admission Office for current LL.B. (Hons.) tuition and semester fees.',
  },
  {
    slug: 'mba-regular',
    title: 'Master of Business Administration (MBA — For BBA Graduates)',
    shortTitle: 'MBA (Regular)',
    level: 'Postgraduate',
    departmentSlug: 'business-administration',
    departmentName: 'Department of Business Administration',
    facultyName: 'School of Business',
    durationNote: 'Graduate Degree Track for BBA Holders — Verify exact duration & credits with School of Business',
    eligibilitySummary:
      'Bachelor of Business Administration (BBA) degree from a recognized university satisfying NEUB postgraduate admission criteria.',
    curriculumHighlights: [
      'Advanced Corporate Finance & Investment Management',
      'Strategic Marketing, Operations Strategy & Business Analytics',
      'Specialized Concentration Electives & Applied Business Thesis',
    ],
    careerPathways: [
      'Senior Management & Banking Leadership',
      'Management Consulting & Financial Advisory',
    ],
    tuitionNote:
      'Consult the NEUB Accounts / Admission Office for graduate fee schedules and alumni or merit waiver rules.',
    syllabusFile: {
      label: 'Download Business Syllabus Outline (.txt)',
      href: '/resources/neub-business-syllabus-outline.txt',
    },
  },
  {
    slug: 'mba-non-bba',
    title: 'Master of Business Administration (MBA — For Non-BBA Graduates)',
    shortTitle: 'MBA (For Non-BBA)',
    level: 'Postgraduate',
    departmentSlug: 'business-administration',
    departmentName: 'Department of Business Administration',
    facultyName: 'School of Business',
    durationNote: 'Graduate Degree Track for Non-Business Bachelor Graduates',
    eligibilitySummary:
      'Recognized Bachelor degree in any discipline (Arts, Science, Engineering, Social Science) meeting NEUB minimum CGPA criteria.',
    curriculumHighlights: [
      'Foundation Courses in Accounting, Economics, Statistics & Management',
      'Core Functional Modules in Finance, Marketing & Organizational Leadership',
      'Concentration Electives & Capstone Business Project',
    ],
    careerPathways: [
      'Transition to Corporate Management & Project Leadership',
      'Healthcare, Engineering & Development Sector Administration',
    ],
    tuitionNote:
      'Consult the NEUB Accounts / Admission Office for current graduate credit fees and waiver options.',
    syllabusFile: {
      label: 'Download Business Syllabus Outline (.txt)',
      href: '/resources/neub-business-syllabus-outline.txt',
    },
  },
  {
    slug: 'ma-english',
    title: 'Master of Arts (Final) in English',
    shortTitle: 'M.A. (Final) in English',
    level: 'Postgraduate',
    departmentSlug: 'english',
    departmentName: 'Department of English',
    facultyName: 'School of Humanities and Social Sciences',
    durationNote: 'Postgraduate Degree (Verify exact semester duration & credits with Department)',
    eligibilitySummary:
      'B.A. (Hons.) in English or equivalent recognized undergraduate qualification meeting NEUB graduate standards.',
    curriculumHighlights: [
      'Contemporary Literary Theory & Comparative World Literature',
      'Advanced Sociolinguistics, Discourse Analysis & Applied ELT',
      'Graduate Research Dissertation / Seminar',
    ],
    careerPathways: [
      'University & College Lecturership',
      'Curriculum Development, Research & Editorial Leadership',
    ],
    tuitionNote:
      'Confirm graduate tuition schedule directly with the NEUB Admission Office.',
  },
  {
    slug: 'llm',
    title: 'Master of Laws (LL.M.)',
    shortTitle: 'LL.M.',
    level: 'Postgraduate',
    departmentSlug: 'law-and-justice',
    departmentName: 'Department of Law and Justice',
    facultyName: 'School of Law and Justice',
    durationNote: 'Postgraduate Legal Degree (Verify exact semester duration & credits)',
    eligibilitySummary:
      'LL.B. (Hons.) degree from a recognized university satisfying NEUB postgraduate criteria.',
    curriculumHighlights: [
      'Advanced Constitutional & Administrative Law',
      'International Trade, Maritime & Corporate Legal Frameworks',
      'Legal Research Methodology & Master Thesis',
    ],
    careerPathways: [
      'Specialized Appellate Advocacy & Legal Academia',
      'International Organizations & Corporate Compliance',
    ],
    tuitionNote:
      'Confirm current LL.M. tuition and waiver availability with the NEUB Admission Office.',
  },
  {
    slug: 'mds',
    title: 'Master in Development Studies (MDS)',
    shortTitle: 'MDS',
    level: 'Postgraduate',
    departmentSlug: 'development-studies',
    departmentName: 'Department of Development Studies and Public Administration',
    facultyName: 'School of Humanities and Social Sciences',
    durationNote: 'Postgraduate Interdisciplinary Degree (Verify exact credit structure)',
    eligibilitySummary:
      'Recognized Bachelor degree in social sciences, humanities, business, or allied disciplines meeting NEUB graduate criteria.',
    curriculumHighlights: [
      'Development Economics, Public Policy & Governance Analysis',
      'Project Design, Monitoring & Impact Evaluation',
      'Field Research Methods & Development Thesis',
    ],
    careerPathways: [
      'National & International NGO Leadership',
      'Public Administration, Policy Analysis & Social Research',
    ],
    tuitionNote:
      'Confirm current MDS tuition and semester schedule with the NEUB Admission Office.',
  },
  {
    slug: 'mph',
    title: 'Master of Public Health (MPH)',
    shortTitle: 'MPH',
    level: 'Postgraduate',
    departmentSlug: 'public-health',
    departmentName: 'Department of Public Health',
    facultyName: 'School of Science & Public Health',
    durationNote: 'Postgraduate Health Sciences Degree (Verify exact credit structure)',
    eligibilitySummary:
      'Recognized Bachelor degree in medical, health, biological, or allied social sciences per NEUB Public Health admission guidelines.',
    curriculumHighlights: [
      'Epidemiology, Biostatistics & Disease Control',
      'Health Systems Management, Nutrition & Environmental Health',
      'Community Health Research & Graduate Dissertation',
    ],
    careerPathways: [
      'Public Health Program Management & Epidemiology',
      'Hospital Administration & Health Policy Research',
    ],
    tuitionNote:
      'Confirm current MPH tuition and intake dates with the NEUB Admission Office.',
  },
];

export interface NoticeItem {
  id: string;
  referenceCode: string;
  title: string;
  category: 'Academic' | 'Admission' | 'Examination' | 'Administrative' | 'Events';
  dateLabel: string;
  contentStatus: 'verified-reference' | 'sample-template';
  isPlaceholderNotice: boolean;
  summary: string;
  body: string[];
  issuedBy: string;
}

export const NOTICES: NoticeItem[] = [
  {
    id: 'admission-intake-guidelines',
    referenceCode: 'NEUB-ADM-REF',
    title: 'Admission Portal, Eligibility & Document Checklist (Verified Reference)',
    category: 'Admission',
    dateLabel: 'Institutional Reference · Verify Current Term on neub.edu.bd',
    contentStatus: 'verified-reference',
    isPlaceholderNotice: false,
    summary:
      'Verified NEUB undergraduate eligibility criteria (SSC/HSC GPA 2.50+ or combined 6.00) and required documents for Spring/Fall online or campus applications.',
    body: [
      'North East University Bangladesh accepts applications for Spring and Fall intakes across Undergraduate (BBA, B.Sc. in CSE, B.A. in English, LL.B. Hons.) and Postgraduate (MBA, M.A. in English, LL.M., MDS, MPH) programs.',
      'Undergraduate applicants generally require a minimum GPA of 2.50 (or 2nd division) in both SSC and HSC examinations, or a combined GPA of 6.00 with at least GPA 2.00 in one exam, or equivalent O-Level/A-Level qualifications.',
      'Required documents include attested academic transcripts and certificates, passport-size photographs, institutional testimonials/recommendations, and a copy of the National ID or Birth Certificate.',
      'For active term application deadlines and exact admission test schedules, always consult the official NEUB notice board at www.neub.edu.bd or admission.neu.ac.bd.',
    ],
    issuedBy: 'NEUB Admission Information Reference',
  },
  {
    id: 'merit-waiver-policy',
    referenceCode: 'NEUB-FIN-REF',
    title: 'Merit-Based Tuition Fee Waivers & Admission Fair Provisions (30%–100%)',
    category: 'Admission',
    dateLabel: 'Institutional Policy Reference · Confirm Active Slabs',
    contentStatus: 'verified-reference',
    isPlaceholderNotice: false,
    summary:
      'Published NEUB waiver provisions range between 30% and 100% on tuition fees and up to 30% on special admission fee campaigns; confirm current semester slabs with Accounts.',
    body: [
      'True to its founding mission of offering quality higher education at an affordable cost in Sylhet, NEUB offers tuition fee waivers between 30% and 100% depending on academic merit, admission fairs, and university waiver criteria, alongside special admission fee waivers (up to 30% during designated promotional drives).',
      'Exact GPA slabs and continuation CGPA thresholds vary by intake circular. Students must confirm active waiver eligibility directly with the Admission and Accounts Office prior to enrollment.',
    ],
    issuedBy: 'NEUB Financial Waiver Reference',
  },
  {
    id: 'library-borrowing-rules',
    referenceCode: 'NEUB-LIB-REF',
    title: 'Central Library Access, Digital Resources & 14-Day Book Lending Rules',
    category: 'Administrative',
    dateLabel: 'Verified Library Operations Policy',
    contentStatus: 'verified-reference',
    isPlaceholderNotice: false,
    summary:
      'Registered students with valid university ID cards may access reading rooms, digital resources, and borrow circulating library volumes for up to 14 days.',
    body: [
      'The NEUB Central Library supports undergraduate and graduate coursework across Business, Computer Science & Engineering, English Literature, Law, Development Studies, and Public Health.',
      'Registered students carrying a valid NEUB Student ID Card may borrow circulating books for up to 14 days, subject to library regulations and timely return policies.',
    ],
    issuedBy: 'NEUB Central Library',
  },
  {
    id: 'academic-calendar-registration',
    referenceCode: 'SAMPLE-REG-01',
    title: '[Sample Template] Semester Course Registration, Mid-Term & Final Exam Schedule',
    category: 'Academic',
    dateLabel: 'Editable Sample Template · Not an Official Circular',
    contentStatus: 'sample-template',
    isPlaceholderNotice: true,
    summary:
      'Editable layout template demonstrating how Registrar course registration windows, mid-term dates, and preparatory breaks can be published once signed circulars are issued.',
    body: [
      'SAMPLE TEMPLATE NOTICE: This entry is a structural placeholder illustrating the standard NEUB semester lifecycle (Class Start, Course Registration Without Fine, Mid-Term Examinations, Preparatory Break, and Final Examinations).',
      'It is NOT an official announcement for any active semester. Replace this template with the signed Registrar circular PDF or official dates from www.neub.edu.bd.',
    ],
    issuedBy: 'Sample Notice Template (Replace with Registrar Circular)',
  },
  {
    id: 'cse-ict-fest-notice',
    referenceCode: 'SAMPLE-EVT-02',
    title: '[Sample Template] Department of CSE Programming Contest & ICT Fest Circular',
    category: 'Events',
    dateLabel: 'Editable Sample Template · Not an Official Circular',
    contentStatus: 'sample-template',
    isPlaceholderNotice: true,
    summary:
      'Editable event notice slot for upcoming Department of CSE coding contests or NEUB ICT Fest circulars once dates and registration links are announced.',
    body: [
      'SAMPLE TEMPLATE NOTICE: While the Department of CSE (est. 2012, neubcse.org) regularly hosts programming contests and the NEUB ICT Fest, this specific notice slot is an editable template with no active event dates.',
      'Replace with official event dates, team rules, and registration links published by the Department of CSE and NEUB CSE Society.',
    ],
    issuedBy: 'Sample Event Template (Department of CSE)',
  },
  {
    id: 'exam-seat-plan-template',
    referenceCode: 'SAMPLE-EXM-03',
    title: '[Sample Template] Examination Admit Card & Room Seat Plan Circular',
    category: 'Examination',
    dateLabel: 'Editable Sample Template · Not an Official Circular',
    contentStatus: 'sample-template',
    isPlaceholderNotice: true,
    summary:
      'Editable examination circular template ready to be replaced with verified room seat plans and exam routines from the Controller of Examinations.',
    body: [
      'SAMPLE TEMPLATE NOTICE: This placeholder demonstrates how examination admit card instructions and room-wise seat plans appear in the archive.',
      'It is NOT a live examination circular. Consult the Office of the Controller of Examinations or www.neub.edu.bd for official routines.',
    ],
    issuedBy: 'Sample Template (Controller of Examinations)',
  },
];

export interface NewsArticle {
  id: string;
  title: string;
  category: 'Campus' | 'Engineering & Tech' | 'Student Life' | 'Governance';
  dateLabel: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
  contentStatus: 'verified-reference' | 'sample-template';
  isEditableTemplate: boolean;
}

export const NEWS_ITEMS: NewsArticle[] = [
  {
    id: 'education-with-innovation-sylhet',
    title: 'Education with Innovation: Institutional Profile Since 2012',
    category: 'Governance',
    dateLabel: 'Institutional Profile · Verified Overview',
    readTime: '3 min read',
    image: IMAGES.heroCampus,
    excerpt:
      'Founded in 2012 in Telihaor, Sheikhghat, North East University Bangladesh advances accessible higher education across five academic schools in Sylhet.',
    content: [
      'Established in 2012 in Sylhet, North East University Bangladesh (NEUB) was founded to provide quality higher education at an affordable cost for students across the region.',
      'Guided by its institutional motto, "Education with Innovation", NEUB operates across Business Administration, Computer Science & Engineering, English, Law & Justice, Development Studies & Public Administration, and Public Health.',
      'For current official university announcements and press releases, visit www.neub.edu.bd.',
    ],
    contentStatus: 'verified-reference',
    isEditableTemplate: false,
  },
  {
    id: 'neub-ict-fest-robotics-culture',
    title: 'Computing Labs, Hardware Prototyping & NEUB ICT Fest Culture',
    category: 'Engineering & Tech',
    dateLabel: 'Department Profile · CSE (Est. 2012)',
    readTime: '3 min read',
    image: IMAGES.cseLab,
    excerpt:
      'Inside the Department of Computer Science and Engineering: Core i5/i7 workstations, Arduino and Raspberry Pi hardware benches, and student technical events.',
    content: [
      'Established in 2012 under the School of Engineering and Technology, the Department of Computer Science and Engineering combines classroom instruction with practical lab facilities.',
      'Campus facilities include Core i5/i7 computing laboratories, high-speed internet, hardware prototyping setups (Arduino, Raspberry Pi), and technical community activities including coding contests and the NEUB ICT Fest.',
      'Departmental curriculum and cost tools are also maintained on the department portal at neubcse.org.',
    ],
    contentStatus: 'verified-reference',
    isEditableTemplate: false,
  },
  {
    id: 'student-societies-campus-community',
    title: 'Student Societies at NEUB: Academic Clubs, Debate, Service & Music',
    category: 'Student Life',
    dateLabel: 'Institutional Profile · Student Organizations',
    readTime: '3 min read',
    image: IMAGES.campusCourtyard,
    excerpt:
      'Seven chartered student clubs—plus musical ensemble Cosmic Ray—support co-curricular growth across business, technology, literature, law, and civic service.',
    content: [
      'Co-curricular engagement at NEUB spans departmental societies—NEUB Business Club, NEUB CSE Society, NEUB English Council, and NEUB Law Students Forum—alongside the NEUB Cultural Club, NEUB Debating Society, NEUB Social Services Club, and student musical band Cosmic Ray.',
    ],
    contentStatus: 'verified-reference',
    isEditableTemplate: false,
  },
  {
    id: 'central-library-academic-research',
    title: '[Sample News Template] Campus Seminar & Event Recap Placeholder',
    category: 'Campus',
    dateLabel: 'Editable Sample Template · Not a Live News Report',
    readTime: '2 min read',
    image: IMAGES.libraryStudy,
    excerpt:
      'Editable news slot showing how upcoming NEUB seminar recaps, convocation stories, or guest lecture reports can be formatted in this archive.',
    content: [
      'SAMPLE TEMPLATE ARTICLE: This item demonstrates the article layout for future campus event stories, seminar coverage, or convocation announcements.',
      'It is NOT a report of a specific dated event. Replace this placeholder in src/data/universityData.ts with verified campus news from www.neub.edu.bd.',
    ],
    contentStatus: 'sample-template',
    isEditableTemplate: true,
  },
];

export const STUDENT_CLUBS = [
  {
    name: 'NEUB Business Club',
    focus: 'Case competitions, leadership workshops, corporate networking, and entrepreneurship forums.',
    department: 'Department of Business Administration',
  },
  {
    name: 'NEUB CSE Society',
    focus: 'Programming contests, software showcases, robotics workshops, and NEUB ICT Fest coordination.',
    department: 'Department of Computer Science & Engineering',
  },
  {
    name: 'NEUB English Council',
    focus: 'Literary symposiums, creative writing circles, drama, and academic communication seminars.',
    department: 'Department of English',
  },
  {
    name: 'NEUB Law Students Forum',
    focus: 'Moot court practice, legal literacy workshops, and constitutional debate initiatives.',
    department: 'Department of Law and Justice',
  },
  {
    name: 'NEUB Cultural Club',
    focus: 'Seasonal festivals, cultural evenings, national observances, and performing arts.',
    department: 'University-Wide Student Organization',
  },
  {
    name: 'NEUB Debating Society',
    focus: 'Parliamentary debate training, inter-university tournaments, and critical rhetoric.',
    department: 'University-Wide Student Organization',
  },
  {
    name: 'NEUB Social Services Club',
    focus: 'Community outreach, blood donation drives, winter relief, and civic volunteering in Sylhet.',
    department: 'University-Wide Student Organization',
  },
  {
    name: 'Cosmic Ray (Student Band)',
    focus: 'Campus music performances, cultural showcases, and student creative expression.',
    department: 'Student Musical Ensemble',
  },
];

export const DOWNLOADABLE_RESOURCES = [
  {
    id: 'academic-calendar',
    title: 'NEUB Academic Calendar Reference Sheet',
    category: 'Academic Calendar',
    format: 'HTML / Printable',
    description:
      'Structured Spring and Fall semester milestone guide covering class start, registration, mid-terms, and finals.',
    href: '/resources/neub-academic-calendar-reference.html',
    filename: 'neub-academic-calendar-reference.html',
  },
  {
    id: 'cse-syllabus',
    title: 'B.Sc. (Engg.) in CSE Curriculum Summary',
    category: 'Syllabus',
    format: 'TXT Outline',
    description:
      'Core programming, hardware, systems, mathematics, and capstone thesis areas for CSE students.',
    href: '/resources/neub-cse-syllabus-outline.txt',
    filename: 'neub-cse-syllabus-outline.txt',
  },
  {
    id: 'business-syllabus',
    title: 'BBA & MBA Academic Structure Overview',
    category: 'Syllabus',
    format: 'TXT Outline',
    description:
      'Core business curriculum tracks and Regular / Non-BBA MBA structure overview.',
    href: '/resources/neub-business-syllabus-outline.txt',
    filename: 'neub-business-syllabus-outline.txt',
  },
  {
    id: 'admission-checklist',
    title: 'Admission Eligibility & Document Checklist',
    category: 'Admission Guide',
    format: 'TXT Checklist',
    description:
      'Verified SSC/HSC & O/A-Level GPA criteria, required documents, and official admission office contacts.',
    href: '/resources/neub-admission-checklist.txt',
    filename: 'neub-admission-checklist.txt',
  },
];

export interface CampusLandmark {
  id: string;
  name: string;
  zone: string;
  summary: string;
  x: number; // SVG map percent 0-100
  y: number;
  hours: string;
}

export const CAMPUS_LANDMARKS: CampusLandmark[] = [
  {
    id: 'admin-block',
    name: 'Administrative & Admission Office',
    zone: 'Front Courtyard · Telihaor Gate',
    summary:
      'Houses the Admission Help Desk, Office of the Registrar, Accounts Desk, and Visitor Reception for prospective students and families.',
    x: 24,
    y: 58,
    hours: 'Sun–Thu, 9:00 AM – 5:00 PM',
  },
  {
    id: 'central-library',
    name: 'NEUB Central Library',
    zone: 'Academic Wing · Quiet Study Floor',
    summary:
      'Reading hall, subject reference shelves across all five schools, digital workstations, and 14-day student book circulation desk.',
    x: 52,
    y: 32,
    hours: 'Open during academic hours (Valid ID required)',
  },
  {
    id: 'cse-labs',
    name: 'CSE Computing & Robotics Labs',
    zone: 'Engineering & Technology Wing',
    summary:
      'Equipped with Core i5/i7 desktop systems, high-speed internet, and Arduino/Raspberry Pi hardware prototyping benches.',
    x: 74,
    y: 44,
    hours: 'Scheduled lab & student project hours',
  },
  {
    id: 'moot-court',
    name: 'Moot Court & Seminar Auditorium',
    zone: 'Law & Academic Seminar Block',
    summary:
      'Dedicated venue for Department of Law & Justice advocacy exercises, guest lectures, and inter-departmental symposia.',
    x: 48,
    y: 66,
    hours: 'Scheduled classes & academic events',
  },
  {
    id: 'student-zone',
    name: 'Student Commons & Club Zone',
    zone: 'Campus Quadrangle',
    summary:
      'Gathering hub for NEUB Business Club, CSE Society, English Council, Law Students Forum, Cultural & Debating Societies.',
    x: 76,
    y: 74,
    hours: 'All campus hours',
  },
];
