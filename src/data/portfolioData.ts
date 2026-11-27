export interface ProjectItem {
  id: string;
  repoName?: string;
  title: string;
  tagline: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  badge?: {
    label: string;
    variant: "live" | "research" | "featured";
  };
  highlights: string[];
  fallbackLanguage: string;
  fallbackStars: number;
}

export interface PublicationItem {
  id: string;
  title: string;
  venue: string;
  year: string;
  type: "Peer-Reviewed Paper" | "Verified Journal Submission" | "Technical Specification" | "Conference Presentation";
  abstract: string;
  links: { label: string; url: string }[];
  tags: string[];
}

export interface CourseItem {
  code: string;
  title: string;
  grade: string; // "A", "A-", "B+", "B", or "Completed"
  category: "Graduate CS" | "Mathematics & Quantitative" | "Undergraduate CS & Tech";
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  url?: string;
  bullets: string[];
  tags: string[];
}

export const PROFILE = {
  name: "Saimon Ahmed",
  headline: "M.S. Computer Science Candidate & Applied Mathematician",
  pitch:
    "Bridging rigorous mathematical theory and software engineering. Magna Cum Laude Mathematics graduate, published cryptography researcher, and builder specializing in Python, symbolic computation, linear algebra, and cryptographic systems. Seeking Software Engineering Internships (CPT Eligible).",
  location: "Long Island / New York Metro Area, NY",
  relocation: "Open to relocation across the East Coast",
  workAuth: "F-1 Student — CPT Eligible (2026–2027 Internships & Co-ops)",
  email: "saimonahmed24793@gmail.com",
  collegeEmail: "sahmed25@sfc.edu",
  photo: "./images/saimon-profile.jpg",
  resumeUrl: "./Saimon_Ahmed_Resume.pdf",
  university: {
    name: "St. Francis College",
    location: "Brooklyn, NY",
    terrierBlue: "#002D72",
    terrierRed: "#C8102E",
  },
  links: {
    github: "https://github.com/SAIMON-AHMED",
    linkedin: "https://www.linkedin.com/in/saimon-ahmed/",
    leetcode: "https://leetcode.com/u/Saimon98/",
    scholar: "https://scholar.google.com/citations?user=Zkc51cgAAAAJ&hl=en",
    orcid: "https://orcid.org/0009-0005-3912-6967",
    medium: "https://medium.com/@saimonahmed24793",
    startup: "https://askesisprep.com",
  },
};

export const EDUCATION = [
  {
    degree: "Master of Science (M.S.) in Computer Science",
    institution: "St. Francis College",
    location: "Brooklyn, NY",
    period: "Expected Graduation: August 2027",
    honors: ["Graduate Experiential Learning Seminar (A)", "Foundations of Programming (A)"],
    details:
      "Focusing on algorithms, computer organization, software engineering, and mathematical/cryptographic software design.",
  },
  {
    degree: "Bachelor of Science (B.S.) in Mathematics",
    institution: "St. Francis College",
    location: "Brooklyn, NY",
    period: "Conferred: May 2026",
    honors: [
      "Magna Cum Laude",
      "Senior Academic Medal (Charter Day Convocation)",
      "4x Consecutive Dean’s List Honoree",
      "President, St. Francis College Math Club",
      "President, Pi Mu Epsilon (PME) Honor Society Chapter",
    ],
    details:
      "Pure and applied mathematics track covering real/complex analysis, abstract algebra, number theory, numerical analysis, and probability.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "jacobian",
    repoName: "jacobian-crypto-composition",
    title: "Jacobian Crypto Composition",
    tagline: "Peer-Reviewed Polynomial Public-Key Cryptosystem",
    description:
      "Implements a novel public-key encryption scheme based on compositions of invertible polynomial maps with Jacobian determinant equal to 1, inspired by the Jacobian Conjecture for post-quantum resilience.",
    techStack: ["Python", "SymPy", "NumPy", "Streamlit", "LaTeX"],
    githubUrl: "https://github.com/SAIMON-AHMED/jacobian-crypto-composition",
    badge: { label: "Peer-Reviewed Research", variant: "research" },
    highlights: [
      "Generates upper/lower triangular maps with symbolic Jacobian determinant = 1",
      "Constructs modularly invertible affine maps & composes trapdoor public keys",
      "Includes runtime benchmarking suite, unit tests, and interactive Streamlit GUI",
    ],
    fallbackLanguage: "Python",
    fallbackStars: 0,
  },
  {
    id: "crypto-engine",
    repoName: "crypto-engine",
    title: "Crypto Engine",
    tagline: "Pure-Python Number Theory, RSA & Symbolic Composition Hashing",
    description:
      "Lightweight, zero-dependency cryptographic engine and CLI implementing lazy prime sieves, custom ModularRing iterators, Extended Euclidean Algorithm, RSA keygen/encryption, and audited file I/O.",
    techStack: ["Python 3.14", "Number Theory", "RSA", "CLI", "Finite Fields"],
    githubUrl: "https://github.com/SAIMON-AHMED/crypto-engine",
    highlights: [
      "Infinite lazy prime generator (yield) in O(1) stream memory",
      "Custom ModularRing(n) iterator protocol for Z/nZ residue classes",
      "Full RSA pipeline with Extended GCD, modular inverse, and audit logging",
    ],
    fallbackLanguage: "Python",
    fallbackStars: 0,
  },
  {
    id: "symbolic-calculus",
    repoName: "symbolic-calculus-engine",
    title: "Symbolic Calculus Engine",
    tagline: "Pure-Python Computer Algebra & Numerical Calculus Suite",
    description:
      "Dependency-free computer algebra system (CAS) built with polymorphic Expression(ABC) classes, exact analytical differentiation, O(h^2) central-difference closures, Simpson's 1/3 quadrature, and lazy generator gradient descent.",
    techStack: ["Python", "OOP / ABC", "Numerical Methods", "Optimization"],
    githubUrl: "https://github.com/SAIMON-AHMED/symbolic-calculus-engine",
    highlights: [
      "Exact symbolic derivatives for Polynomial, Trigonometric, and Exponential trees",
      "Higher-order closures achieving quadratic O(h^2) numerical differentiation",
      "Lazy generator gradient_descent yielding (x_n, f(x_n)) trajectories",
    ],
    fallbackLanguage: "Python",
    fallbackStars: 0,
  },
  {
    id: "vector-matrix",
    repoName: "vector_and_matrix_engine",
    title: "Vector & Matrix Engine",
    tagline: "Pure-Python Linear Algebra, Vector Similarity & Binary I/O",
    description:
      "Zero-dependency linear algebra library featuring overloaded Vector/Matrix operators, Euclidean norm and Cosine Similarity for high-dimensional embeddings, C-struct binary serialization, and empirical O(n^3) benchmarking.",
    techStack: ["Python", "Linear Algebra", "Binary I/O", "Benchmarking"],
    githubUrl: "https://github.com/SAIMON-AHMED/vector_and_matrix_engine",
    highlights: [
      "Cosine similarity engine for high-dimensional embedding vectors",
      "Fast binary serialization via struct & bytearray.readinto",
      "Empirical O(n^3) scaling validation using time.perf_counter()",
    ],
    fallbackLanguage: "Python",
    fallbackStars: 0,
  },
  {
    id: "deposit-token",
    repoName: "DepositTokenProtocol",
    title: "Deposit Token Protocol",
    tagline: "Ethereum Smart Contract Protocol for Reserve Verification",
    description:
      "Blockchain smart contract protocol built with Solidity, Hardhat, and React for decentralized reserve verification and token mechanics.",
    techStack: ["Solidity", "Hardhat", "React", "JavaScript"],
    githubUrl: "https://github.com/SAIMON-AHMED/DepositTokenProtocol",
    badge: { label: "Blockchain", variant: "featured" },
    highlights: [
      "Smart contract reserve verification architecture on Ethereum",
      "Automated testing and deployment workflow with Hardhat",
    ],
    fallbackLanguage: "Solidity",
    fallbackStars: 0,
  },
];

export const HOBBY_PROJECTS = [
  {
    title: "LinguaKey (In Progress)",
    badge: "In Progress • AI-Assisted Hobby Project",
    description:
      "AI-assisted hobby project exploring a real-time multilingual messaging platform with cross-language translation across mobile and backend clients. Currently in active development.",
  },
  {
    title: "Askesis Exam Prep (askesisprep.com)",
    badge: "Side / Hobby Project",
    description:
      "Personal side project exploring AI-assisted product development for SAT, ACT, GRE, GMAT, SHSAT, and NY Regents exam preparation. Directed and monitored AI coding agents to assemble and deploy the web application.",
    url: "https://askesisprep.com",
  },
];

export const SECONDARY_CREDENTIALS = [
  {
    level: "12th Grade — Higher Secondary Certificate (HSC)",
    board: "Board of Intermediate and Secondary Education, Sylhet",
    institution: "Jalalabad Cantonment Public School & College",
    year: "2017",
    group: "Science",
    gpa: "GPA 5.00 / 5.00",
    certificatePdf: "./certificates/HSC_Certificate.pdf",
    transcriptPdf: "./certificates/HSC_Transcripts.pdf",
  },
  {
    level: "10th Grade — Secondary School Certificate (SSC)",
    board: "Board of Intermediate and Secondary Education, Sylhet",
    institution: "Police Line High School, Sylhet",
    year: "2015",
    group: "Science",
    gpa: "GPA 5.00 / 5.00",
    certificatePdf: "./certificates/SSC_Certificate.pdf",
    transcriptPdf: "./certificates/SSC_Transcripts.pdf",
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "aucmcs-jacobian",
    title: "A Polynomial Public-Key Cryptosystem Based on Jacobian-Preserving Composition",
    venue: "Annals of the University of Craiova - Mathematics and Computer Science Series (AUCMCS) • Co-authored with Prof. Dr. Lavinia Ciungu",
    year: "2025",
    type: "Peer-Reviewed Paper",
    abstract:
      "Co-authored with Prof. Dr. Lavinia Ciungu; peer-reviewed research introducing an algebraic public-key cryptosystem constructed from compositions of triangular and affine polynomial maps with unit Jacobian determinant, investigating invertibility guarantees and post-quantum security.",
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=Zkc51cgAAAAJ&hl=en" },
      { label: "ORCID Record", url: "https://orcid.org/0009-0005-3912-6967" },
      { label: "Reference Code", url: "https://github.com/SAIMON-AHMED/jacobian-crypto-composition" },
    ],
    tags: ["Cryptography", "Jacobian Conjecture", "Polynomial Maps", "Post-Quantum"],
  },
  {
    id: "pme-1420",
    title: "Formal Solution to Problem 1420: Asymptotic Limits of Riemann Sum Products",
    venue: "Pi Mu Epsilon Journal (Verified Correct Submission)",
    year: "2025",
    type: "Verified Journal Submission",
    abstract:
      "Authored a formal analytical solution evaluating limiting products of Riemann-type sums using logarithmic transformations, integral bounds, and asymptotic analysis; verified as correct by the editorial board (unpublished due to an earlier identical submission).",
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=Zkc51cgAAAAJ&hl=en" },
      { label: "ORCID Record", url: "https://orcid.org/0009-0005-3912-6967" },
    ],
    tags: ["Real Analysis", "Riemann Sums", "Asymptotics", "Pi Mu Epsilon"],
  },
  {
    id: "union-rsa",
    title: "Cryptography & the RSA (Rivest-Shamir-Adleman) Cryptosystem",
    venue: "Union College (Co-Presented with Sheikh Diallo)",
    year: "2025",
    type: "Conference Presentation",
    abstract:
      "Co-presented with Sheikh Diallo on classical-to-modern cryptography, walking through Vigenere polyalphabetic substitution (mod 26) and the mathematical foundations of RSA public-key encryption: prime factorization, Euler's totient phi(n), modular multiplicative inverses, and encryption/decryption examples.",
    links: [
      { label: "Crypto Engine Code", url: "https://github.com/SAIMON-AHMED/crypto-engine" },
    ],
    tags: ["RSA Cryptosystem", "Vigenere Cipher", "Number Theory", "Union College"],
  },
  {
    id: "sch-spec",
    title: "Symbolic Composition Hashing (SCH) over Finite Prime Fields",
    venue: "Cryptographic Reference Specification & Medium Technical Series",
    year: "2025–2026",
    type: "Technical Specification",
    abstract:
      "Designed and implemented a reference cryptographic hashing framework utilizing non-linear symbolic polynomial composition over finite prime fields GF(p) to achieve avalanche diffusion.",
    links: [
      { label: "Medium Articles", url: "https://medium.com/@saimonahmed24793" },
      { label: "Crypto Engine Repo", url: "https://github.com/SAIMON-AHMED/crypto-engine" },
    ],
    tags: ["Finite Fields", "Hashing", "Symbolic Computation", "Python"],
  },
];

export const COURSEWORK: CourseItem[] = [
  // Graduate CS (Option B curation: A/A-/B+/B shown with grades, others marked Completed)
  { code: "CS 6001", title: "Foundations of Programming", grade: "A", category: "Graduate CS" },
  { code: "CS 6002", title: "Computer Organization", grade: "A-", category: "Graduate CS" },
  { code: "MGT 6990", title: "Graduate Experiential Learning Seminar", grade: "A", category: "Graduate CS" },
  { code: "CS 6003", title: "Analysis of Algorithms", grade: "Completed", category: "Graduate CS" },
  { code: "CS 6005", title: "Software Engineering", grade: "Completed", category: "Graduate CS" },

  // Mathematics & Quantitative
  { code: "MAT 2202", title: "Calculus I", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT 2203", title: "Calculus II", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT 3304", title: "Calculus III", grade: "A-", category: "Mathematics & Quantitative" },
  { code: "MAT 4403", title: "Advanced Calculus I", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT 4404", title: "Advanced Calculus II", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT 3312", title: "Linear Algebra", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT 3401", title: "Differential Equations I", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT 4409", title: "Modern Algebra", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT 3406", title: "Theory of Numbers", grade: "A-", category: "Mathematics & Quantitative" },
  { code: "MAT 4415", title: "Probability Theory", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT 2301", title: "Statistics", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT 4418", title: "Senior Seminar", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT ELE", title: "Discrete Mathematics", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT ELE", title: "Complex Analysis", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT ELE", title: "Numerical Analysis", grade: "A", category: "Mathematics & Quantitative" },
  { code: "MAT ELE", title: "Vector & Tensor Analysis", grade: "A", category: "Mathematics & Quantitative" },

  // Undergraduate CS & Tech
  { code: "IT ELE", title: "Data Structures", grade: "A", category: "Undergraduate CS & Tech" },
  { code: "IT ELE", title: "Algorithm Design & Analysis", grade: "A", category: "Undergraduate CS & Tech" },
  { code: "IT 2410", title: "Web Design", grade: "A", category: "Undergraduate CS & Tech" },
  { code: "IT 2440", title: "Scripting Languages", grade: "A-", category: "Undergraduate CS & Tech" },
  { code: "IT 1001", title: "Computer Tools", grade: "A", category: "Undergraduate CS & Tech" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "President — Pi Mu Epsilon (PME) Honor Society Chapter",
    organization: "St. Francis College",
    location: "Brooklyn, NY",
    period: "Leadership",
    bullets: [
      "Led the St. Francis College chapter of the national Pi Mu Epsilon mathematics honor society, promoting undergraduate mathematical research and problem-solving.",
      "Coordinated academic seminars, student research presentations, and journal problem-solving initiatives.",
    ],
    tags: ["Leadership", "Mathematical Research", "Pi Mu Epsilon"],
  },
  {
    role: "President — St. Francis College Math Club",
    organization: "St. Francis College",
    location: "Brooklyn, NY",
    period: "Leadership",
    bullets: [
      "Directed club operations, mathematical workshops, and peer mentoring sessions connecting pure mathematics with algorithmic problem solving.",
      "Organized campus-wide math events and collaborative study groups for calculus, linear algebra, and discrete mathematics.",
    ],
    tags: ["Leadership", "Community Building", "Problem Solving"],
  },
  {
    role: "Invited Presenter — RSA Cryptosystem & Classical Ciphers",
    organization: "Union College (with Sheikh Diallo)",
    location: "Schenectady, NY",
    period: "2025",
    bullets: [
      "Co-presented with Sheikh Diallo on cryptographic foundations from the Vigenere cipher (mod 26) to the RSA public-key cryptosystem.",
      "Demonstrated prime selection, Euler's totient function phi(n) = (p-1)(q-1), modular inverse key generation, and step-by-step encryption/decryption.",
    ],
    tags: ["RSA", "Public-Key Cryptography", "Number Theory", "Presentation"],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Languages",
    items: ["Python (3.14)", "JavaScript (ES6+)", "C++", "HTML5 / CSS3", "LaTeX", "Solidity"],
  },
  {
    title: "Web & Blockchain Frameworks",
    items: ["React", "Node.js", "Hardhat", "Ethers.js"],
  },
  {
    title: "Math & Scientific Computing",
    items: ["SymPy", "NumPy", "Symbolic Computation", "Cryptography", "Linear Algebra", "Numerical Methods"],
  },
  {
    title: "Tools & Environments",
    items: ["Git & GitHub", "VS Code", "PowerShell", "Streamlit"],
  },
];

export const CERTIFICATIONS: {
  name: string;
  issuer: string;
  date?: string;
  detail: string;
  url?: string;
  pdfUrl?: string;
}[] = [
  {
    name: "Python Essentials 1",
    issuer: "Cisco Networking Academy • Python Institute",
    date: "October 21, 2026",
    detail:
      "Completed Python Essentials 1 offered by Networking Academy through the Cisco Networking Academy program (Cert ID: f5e80804-9f85-4c6c-a863-d895cd70edee).",
    url: "https://www.credly.com/badges/532b2df3-c51b-4567-b21e-a26bafdee7e0/public_url",
    pdfUrl: "./certificates/Cisco_Python_Essentials_1.pdf",
  },
  {
    name: "Python Essentials 2",
    issuer: "Cisco Networking Academy • OpenEDG Python Institute",
    date: "November 9, 2026",
    detail:
      "Statement of Achievement for completing Python Essentials 2 (40 hours): multi-module Python 3 programs, OOP, and standard library engineering.",
    url: "https://www.credly.com/badges/736e8526-966e-49d7-b3cf-192cabef8c33/public_url",
    pdfUrl: "./certificates/Cisco_Python_Essentials_2.pdf",
  },
  {
    name: "Blockchain Specialization (4 Courses)",
    issuer: "University at Buffalo (SUNY) • Coursera",
    date: "May 31, 2024",
    detail:
      "Completed all 4 courses: Blockchain Basics, Smart Contracts, Decentralized Applications (Dapps), and Blockchain Platforms (ID: 5CV7CYG465HL).",
    url: "https://coursera.org/verify/specialization/5CV7CYG465HL",
    pdfUrl: "./certificates/Coursera_5CV7CYG465HL.pdf",
  },
  {
    name: "BlockchainExpert — Certificate of Completion",
    issuer: "AlgoExpert",
    date: "June 22, 2024",
    detail:
      "Completed all lessons and passed all blockchain assessments on AlgoExpert.io (ID: fa4fb3a0a0).",
    url: "https://certificate.algoexpert.io/BCE-fa4fb3a0a0",
    pdfUrl: "./certificates/BlockchainExpert_Certificate.pdf",
  },
  {
    name: "Duolingo English Test — 125 Overall",
    issuer: "Duolingo",
    date: "December 30, 2023",
    detail:
      "Official Score: 125/160 Overall (Comprehension: 135, Literacy: 130, Conversation: 115, Production: 100).",
    url: "https://certs.duolingo.com/41aee006f13d5ded95a27f725a32be27",
    pdfUrl: "./certificates/Duolingo_English_Test.pdf",
  },
  {
    name: "PCPP1 (Certified Professional Python Programmer Level 1)",
    issuer: "Python Institute (Candidate)",
    detail: "Advanced OOP, GUI/network programming, file processing, and best-practice PEP standards.",
  },
];
