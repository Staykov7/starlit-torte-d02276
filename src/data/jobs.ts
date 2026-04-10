export interface Job {
  id: number
  title: string
  company: string
  companyLogo?: string
  location: string
  remote: boolean
  category: string
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship'
  salary: string
  shortDescription: string
  description: string
  requirements: string[]
  benefits: string[]
  postedDate: string
}

export const categories = [
  'All',
  'Engineering',
  'Design',
  'Marketing',
  'Sales',
  'Product',
  'Data & Analytics',
  'Finance',
  'Operations',
  'Customer Support',
]

const jobs: Job[] = [
  {
    id: 1,
    title: 'Senior Frontend Engineer',
    company: 'Acme Technologies',
    location: 'San Francisco, CA',
    remote: true,
    category: 'Engineering',
    type: 'Full-time',
    salary: '$130,000 – $170,000',
    shortDescription:
      'Join our team to build next-generation web experiences using React and TypeScript.',
    description:
      'We are looking for a Senior Frontend Engineer to lead the development of our customer-facing applications. You will work closely with design, product, and backend teams to deliver high-quality features at scale.',
    requirements: [
      '5+ years of frontend development experience',
      'Expert-level React and TypeScript skills',
      'Experience with state management (Redux, Zustand, or similar)',
      'Strong understanding of web performance optimization',
      'Experience with testing frameworks (Jest, Vitest, Playwright)',
    ],
    benefits: [
      'Competitive salary and equity',
      'Unlimited PTO',
      'Remote-first culture',
      'Health, dental, and vision insurance',
      '$2,000 annual learning budget',
    ],
    postedDate: '2026-04-08',
  },
  {
    id: 2,
    title: 'Product Designer',
    company: 'Streamline Co.',
    location: 'New York, NY',
    remote: false,
    category: 'Design',
    type: 'Full-time',
    salary: '$110,000 – $145,000',
    shortDescription:
      'Help shape user experiences for millions of customers across our SaaS platform.',
    description:
      'Streamline Co. is seeking a talented Product Designer to join our growing design team. You will own end-to-end design for key product areas, from initial discovery through to polished UI.',
    requirements: [
      '3+ years of product design experience',
      'Proficiency in Figma',
      'Strong portfolio showing UX process and visual design',
      'Experience conducting user research and usability testing',
      'Ability to collaborate cross-functionally with engineers and PMs',
    ],
    benefits: [
      'Competitive compensation',
      '401(k) with company match',
      'Flexible work hours',
      'Weekly team lunches',
      'Professional development budget',
    ],
    postedDate: '2026-04-07',
  },
  {
    id: 3,
    title: 'Data Scientist',
    company: 'Insight Analytics',
    location: 'Austin, TX',
    remote: true,
    category: 'Data & Analytics',
    type: 'Full-time',
    salary: '$120,000 – $155,000',
    shortDescription:
      'Drive data-driven decision making through advanced analytics and machine learning models.',
    description:
      'Insight Analytics is hiring a Data Scientist to join our core data team. You will develop predictive models, analyze large datasets, and communicate findings to stakeholders across the organization.',
    requirements: [
      'MS or PhD in Statistics, Computer Science, or related field',
      '3+ years of industry experience in data science',
      'Proficiency in Python (pandas, scikit-learn, PyTorch/TensorFlow)',
      'Experience with SQL and data warehouses (Snowflake, BigQuery)',
      'Strong communication and data storytelling skills',
    ],
    benefits: [
      'Stock options',
      'Remote-friendly',
      'Annual company retreat',
      'Comprehensive health benefits',
      'Home office stipend',
    ],
    postedDate: '2026-04-06',
  },
  {
    id: 4,
    title: 'Growth Marketing Manager',
    company: 'LaunchPad Ventures',
    location: 'Remote',
    remote: true,
    category: 'Marketing',
    type: 'Full-time',
    salary: '$95,000 – $125,000',
    shortDescription:
      'Lead customer acquisition and retention campaigns to accelerate our growth trajectory.',
    description:
      'LaunchPad Ventures is looking for a Growth Marketing Manager who thrives in fast-paced startup environments. You will own top-of-funnel acquisition strategies, run experiments, and optimize conversion funnels.',
    requirements: [
      '4+ years of growth or performance marketing experience',
      'Proficiency with paid channels (Google, Meta, LinkedIn)',
      'Experience with A/B testing and experimentation',
      'Strong analytical skills and comfort with data',
      'Familiarity with marketing automation tools',
    ],
    benefits: [
      'Fully remote position',
      'Generous equity package',
      'Flexible schedule',
      'Monthly wellness stipend',
      '100% covered health insurance',
    ],
    postedDate: '2026-04-05',
  },
  {
    id: 5,
    title: 'Backend Engineer (Go)',
    company: 'CloudCore Systems',
    location: 'Seattle, WA',
    remote: true,
    category: 'Engineering',
    type: 'Full-time',
    salary: '$140,000 – $180,000',
    shortDescription:
      'Build high-performance distributed systems powering our cloud infrastructure platform.',
    description:
      'CloudCore Systems is expanding its backend engineering team. You will design and implement scalable microservices, APIs, and infrastructure automation tools used by thousands of enterprises.',
    requirements: [
      '4+ years of backend development experience',
      'Strong Go programming skills',
      'Experience designing distributed systems',
      'Knowledge of Kubernetes and containerization',
      'Familiarity with cloud platforms (AWS, GCP, or Azure)',
    ],
    benefits: [
      'Top-of-market compensation',
      'Annual performance bonuses',
      'Remote-friendly with WeWork access',
      'Full benefits package',
      '$3,000 conference and training budget',
    ],
    postedDate: '2026-04-04',
  },
  {
    id: 6,
    title: 'Product Manager',
    company: 'NovaSoft',
    location: 'Chicago, IL',
    remote: false,
    category: 'Product',
    type: 'Full-time',
    salary: '$115,000 – $150,000',
    shortDescription:
      'Drive the roadmap for our flagship B2B SaaS product serving enterprise customers.',
    description:
      'NovaSoft is seeking an experienced Product Manager to own our core product suite. You will work with engineering, design, and sales to identify customer needs, prioritize features, and ship impactful product improvements.',
    requirements: [
      '3+ years of product management experience in B2B SaaS',
      'Strong customer empathy and discovery skills',
      'Ability to write clear product specs and user stories',
      'Experience with agile development processes',
      'Excellent verbal and written communication',
    ],
    benefits: [
      'Competitive salary + bonus',
      'Equity package',
      'Hybrid work model (3 days/week in office)',
      'Full health benefits',
      'Parental leave policy',
    ],
    postedDate: '2026-04-03',
  },
  {
    id: 7,
    title: 'Sales Development Representative',
    company: 'Momentum CRM',
    location: 'Denver, CO',
    remote: false,
    category: 'Sales',
    type: 'Full-time',
    salary: '$55,000 – $75,000 + commission',
    shortDescription:
      'Prospect and qualify new business opportunities to fuel our sales pipeline.',
    description:
      'Momentum CRM is hiring SDRs to join our high-energy sales team. You will be the first point of contact for potential customers, generating qualified leads through outbound and inbound activities.',
    requirements: [
      '1+ year of sales or customer-facing experience',
      'Strong communication and interpersonal skills',
      'Goal-oriented mindset with a track record of hitting targets',
      'Familiarity with CRM tools (Salesforce, HubSpot)',
      'Coachable and eager to learn',
    ],
    benefits: [
      'Base + uncapped commission',
      'Career advancement opportunities',
      'Sales training and mentorship',
      'Team events and incentive trips',
      'Health and dental benefits',
    ],
    postedDate: '2026-04-02',
  },
  {
    id: 8,
    title: 'UX Researcher',
    company: 'Acme Technologies',
    location: 'San Francisco, CA',
    remote: true,
    category: 'Design',
    type: 'Full-time',
    salary: '$105,000 – $135,000',
    shortDescription:
      'Uncover deep user insights that inform product strategy and design decisions.',
    description:
      'Acme Technologies is looking for a UX Researcher to join our design team. You will plan and execute mixed-methods research, synthesize findings, and present actionable insights to product and design leadership.',
    requirements: [
      '3+ years of UX research experience',
      'Proficiency in both qualitative and quantitative methods',
      'Experience with research tools (UserTesting, Dovetail, etc.)',
      'Strong communication and presentation skills',
      'Ability to translate ambiguous problems into research questions',
    ],
    benefits: [
      'Remote-first environment',
      'Competitive salary and equity',
      'Annual research conference budget',
      'Home office allowance',
      'Comprehensive benefits',
    ],
    postedDate: '2026-04-01',
  },
  {
    id: 9,
    title: 'DevOps Engineer',
    company: 'Orbita Labs',
    location: 'Boston, MA',
    remote: true,
    category: 'Engineering',
    type: 'Contract',
    salary: '$85–$110/hour',
    shortDescription:
      'Strengthen our CI/CD pipelines and cloud infrastructure for a fast-scaling platform.',
    description:
      'Orbita Labs is seeking a contract DevOps Engineer to help us scale our infrastructure and improve developer experience. You will work with our engineering team to modernize deployment pipelines and harden our cloud environment.',
    requirements: [
      '4+ years of DevOps or platform engineering experience',
      'Expertise with AWS or GCP',
      'Strong Terraform and Infrastructure as Code skills',
      'Experience with GitHub Actions or similar CI/CD tools',
      'Knowledge of security best practices',
    ],
    benefits: [
      'Competitive contract rates',
      'Flexible hours',
      'Fully remote',
      'Opportunity for extension or full-time conversion',
    ],
    postedDate: '2026-03-30',
  },
  {
    id: 10,
    title: 'Customer Success Manager',
    company: 'Streamline Co.',
    location: 'New York, NY',
    remote: false,
    category: 'Customer Support',
    type: 'Full-time',
    salary: '$80,000 – $105,000',
    shortDescription:
      'Partner with key accounts to ensure product adoption, satisfaction, and renewal.',
    description:
      'Streamline Co. is hiring a Customer Success Manager to manage a portfolio of mid-market and enterprise accounts. You will proactively engage customers, monitor health metrics, and drive value realization.',
    requirements: [
      '2+ years of customer success or account management experience',
      'Experience with SaaS products',
      'Strong relationship-building skills',
      'Data-driven approach to customer health and retention',
      'Excellent written and verbal communication',
    ],
    benefits: [
      'Base salary + retention bonus',
      '401(k) match',
      'Full health coverage',
      'Monthly team activities',
      'Growth into senior CSM roles',
    ],
    postedDate: '2026-03-29',
  },
  {
    id: 11,
    title: 'Financial Analyst',
    company: 'Apex Capital Group',
    location: 'New York, NY',
    remote: false,
    category: 'Finance',
    type: 'Full-time',
    salary: '$90,000 – $120,000',
    shortDescription:
      'Support strategic financial planning, modeling, and analysis for executive leadership.',
    description:
      'Apex Capital Group is seeking a Financial Analyst to join our corporate finance team. You will build financial models, analyze performance against targets, and support fundraising and M&A due diligence activities.',
    requirements: [
      "Bachelor's degree in Finance, Accounting, or Economics",
      '2+ years of financial analysis or investment banking experience',
      'Advanced Excel and financial modeling skills',
      'Experience with BI tools (Tableau, Looker)',
      'Detail-oriented with strong analytical mindset',
    ],
    benefits: [
      'Competitive compensation + bonus',
      'CFA exam sponsorship',
      'Premium health benefits',
      'Annual team offsite',
      'Downtown office with great perks',
    ],
    postedDate: '2026-03-28',
  },
  {
    id: 12,
    title: 'Operations Coordinator',
    company: 'SwiftLog Logistics',
    location: 'Dallas, TX',
    remote: false,
    category: 'Operations',
    type: 'Full-time',
    salary: '$55,000 – $70,000',
    shortDescription:
      'Coordinate day-to-day logistics operations and help streamline our supply chain.',
    description:
      'SwiftLog Logistics is hiring an Operations Coordinator to support our regional logistics team. You will manage shipment schedules, coordinate with carriers and warehouses, and identify process improvement opportunities.',
    requirements: [
      '1+ year of operations or logistics experience',
      'Strong organizational and multitasking abilities',
      'Proficiency in Excel and logistics software',
      'Problem-solving mindset',
      'Excellent communication skills',
    ],
    benefits: [
      'Competitive pay',
      'Health and dental insurance',
      '401(k)',
      'Paid time off',
      'Career development opportunities',
    ],
    postedDate: '2026-03-27',
  },
]

export default jobs
