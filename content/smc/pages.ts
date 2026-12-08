import type { NodeLabel } from '@/components/smc/figures';

/**
 * Page copy for the Softmax Co site, as approved on the design canvases.
 * British spelling is deliberate here: this is published copy.
 */

export type Principle = { title: string; body: string };

/* ------------------------------------------------------------------ people */

export const people = [
  {
    key: 'kaleb',
    name: 'Kaleb',
    role: 'Founder, Engineer',
    src: '/images/kaleb.jpg',
    width: 649,
    height: 812,
    position: '50% 35%',
    bio: 'With a background in aerospace engineering, Kaleb has worked in data engineering and consultancy since 2018. His professional experience includes Deliveroo, Santander and the UK Ministry of Justice.',
  },
  {
    key: 'margaux',
    name: 'Margaux',
    role: 'AI',
    src: '/images/margaux.jpg',
    width: 1438,
    height: 1601,
    position: '50% 20%',
    bio: 'Margaux holds an MSc with distinction from Imperial College London, where she received the 2023 prize for the best MSc Pure Mathematics project. She is a senior machine learning engineer at Oak National Academy, building AI systems for education.',
  },
  {
    key: 'luka',
    name: 'Luka',
    role: 'Product',
    src: '/images/luka.jpg',
    width: 1440,
    height: 1411,
    position: '50% 25%',
    bio: 'Luka holds an MSc in Physics with distinction from the University of Manchester and has five years of experience leading products and technical teams in renewable energy. His professional experience includes renewable energy company AmpX and CDP.',
  },
  {
    key: 'izaak',
    name: 'Izaak',
    role: 'Advisor',
    src: '/images/izaak.png',
    width: 554,
    height: 492,
    position: '70% 40%',
    bio: 'Izaak has over a decade of software engineering experience. Previously Head of Engineering at AllBright, he is currently CTO at Founders and Coders C.I.C.',
  },
];

/**
 * Previous employers of the team. `size` is the display height in px on
 * desktop, matched optically: stacked marks are set about twice the height of
 * wordmarks. AmpX is a mark without a wordmark, so its name is set beside it.
 */
export const experience = {
  logos: [
    { name: 'Deliveroo', src: '/smc/logos/deliveroo.png', width: 709, height: 190, size: 26, wordmark: true },
    { name: 'Santander', src: '/smc/logos/santander.svg', width: 816, height: 144, size: 24, wordmark: true },
    { name: 'Ministry of Justice', src: '/smc/logos/moj.png', width: 538, height: 512, size: 50, wordmark: true },
    { name: 'Oak National Academy', src: '/smc/logos/oak.png', width: 708, height: 321, size: 44, wordmark: true },
    { name: 'AmpX', src: '/smc/logos/ampx.png', width: 400, height: 400, size: 28, wordmark: false },
    { name: 'CDP', src: '/smc/logos/cdp.svg', width: 1667, height: 437, size: 22, wordmark: true },
    { name: 'AllBright', src: '/smc/logos/allbright.png', width: 709, height: 70, size: 15, wordmark: true },
  ],
};

/* ------------------------------------------------------------------ home */

export const home = {
  meta: {
    title: 'Softmax Co: Complex problems. Experienced engineers. Frontier AI.',
    description:
      'Softmax Co is a boutique AI-native engineering consultancy in London. We help growth, operations and product teams move from demos to deployed agentic systems with measurable outcomes.',
  },
  hero: {
    title: ['Complex problems.', 'Experienced engineers.', 'Frontier AI.'],
    lead: 'We help growth, operations, and product teams move from demos to deployed agentic systems with measurable outcomes.',
    secondary: { label: 'Explore our work', href: '#work' },
    caption: 'Company Brain system architecture.',
  },
  work: {
    title: 'Engineering with measurable impact.',
    lead: 'From organisational intelligence to consumer applications, we build systems that solve real problems.',
    figures: 'Fig. 02–04 · Plate 01',
  },
  expertise: {
    title: 'From complex problems to working systems.',
    lead: 'We bring together AI, data and production engineering to build the right solution for your business.',
    services: [
      {
        n: '01',
        title: 'Agentic AI & intelligent automation',
        body: 'Automate complex workflows with intelligent systems that reason, act and integrate with your existing operations. Keep people in control where their judgement matters.',
        related: 'Company Brain · traxn',
      },
      {
        n: '02',
        title: 'Knowledge & retrieval systems',
        body: 'Make organisational knowledge accessible and actionable. Connect documents, databases and fragmented information through reliable retrieval and intelligent interfaces.',
        related: 'Company Brain',
      },
      {
        n: '03',
        title: 'Data engineering & infrastructure',
        body: 'Build the foundations that reliable AI depends on. Design, modernise and integrate data platforms, pipelines and infrastructure.',
        related: 'Company Brain · traxn',
      },
      {
        n: '04',
        title: 'AI infrastructure & productionisation',
        body: 'Move beyond the prototype. Deploy, evaluate and operate AI systems with the reliability, security and observability that production demands.',
        related: 'Company Brain · traxn',
      },
    ],
  },
  why: {
    title: 'Built differently.',
    items: [
      {
        title: 'Experienced engineers. Not career consultants.',
        body: 'Work directly with engineers who understand complex systems, make technical decisions and take responsibility for what they build.',
        link: { label: 'See our people', href: '#people' },
      },
      {
        title: 'AI-native engineering.',
        body: 'We use frontier AI throughout our engineering workflow to accelerate delivery, without compromising architecture, testing or human oversight.',
        link: { label: 'See traxn', href: '/work/traxn' },
      },
      {
        title: 'Production systems. Not impressive demos.',
        body: 'A working prototype is only the beginning. We engineer for the realities of deployment, integration, reliability and long-term ownership.',
        link: { label: 'See Company Brain', href: '/work/company-brain' },
      },
    ],
  },
  approach: {
    title: 'From understanding to ownership.',
    lead: 'Every engagement follows a clear process. We establish the problem, validate the solution and build systems your team can understand, operate and own.',
    stages: [
      { n: '01', name: 'Understand', body: 'Establish the business context, technical landscape, constraints and success criteria.' },
      { n: '02', name: 'Validate', body: 'Test assumptions, evaluate alternatives and establish technical feasibility and commercial value.' },
      { n: '03', name: 'Build', body: 'Engineer the solution iteratively, with transparent communication and continuous client involvement.' },
      { n: '04', name: 'Deploy', body: 'Integrate into real operations, with appropriate testing, evaluation, security and monitoring.' },
      { n: '05', name: 'Measure & transfer', body: 'Measure outcomes against agreed criteria. Transfer the knowledge, documentation and systems needed for independent ownership.' },
    ],
    principles: [
      'Problem before technology.',
      'Speed without compromise.',
      'No black boxes.',
      'No dependency by design.',
    ],
  },
  people: {
    title: 'Engineers at the core.',
    lead: 'SMC is an independent engineering consultancy bringing together expertise across AI, data, software and product development.',
    line: 'Small teams. Direct collaboration. Technical depth.',
  },
  contact: {
    title: 'What are you working on?',
    body: [
      "Whether you're exploring an opportunity for AI, automating a complex workflow or bringing an existing system into production, start with a conversation.",
      'Speak directly with an engineer about your business, your challenges and what could be built.',
    ],
  },
};

/* ------------------------------------------------------------------ expertise */

export type Service = {
  n: string;
  name: string;
  title: string;
  paras: string[];
  capabilities: string[];
  useCases: string[];
  related: Array<{ label: string; slug: string }>;
  flow: NodeLabel[];
  highlight?: number;
};

const CB = { label: 'Company Brain', slug: 'company-brain' };
const TRAXN = { label: 'traxn', slug: 'traxn' };

export const expertise = {
  meta: {
    title: 'Expertise',
    description:
      'Agentic AI and intelligent automation, knowledge and retrieval systems, data engineering, and AI infrastructure. Softmax Co designs, builds and deploys AI and data systems that work in production.',
  },
  head: {
    title: 'The engineering behind intelligent systems.',
    lead: 'We design, build and deploy AI and data systems that solve complex business problems.',
    paras: [
      'From automating operational workflows to modernising data infrastructure, we combine experienced engineering with frontier AI to deliver systems that work in production.',
      'We are technology-independent. We choose the architecture, models and tools that best serve the problem, whether that involves AI or conventional engineering.',
    ],
  },
  services: [
    {
      n: '01',
      name: 'Agentic AI & intelligent automation',
      title: 'Put intelligence to work.',
      paras: [
        'Complex business processes often involve fragmented systems, manual decisions and repetitive tasks that conventional automation struggles to address.',
        'We build intelligent systems that interpret context, make decisions within defined boundaries and execute workflows across your existing tools and infrastructure.',
        'Designed around your operations, with human oversight where it matters.',
      ],
      capabilities: [
        'AI agents and multi-agent systems',
        'Agent orchestration and execution frameworks',
        'Tool integration and function calling',
        'Human-in-the-loop workflows',
        'Structured reasoning and output validation',
        'Intelligent process automation',
        'Conversational interfaces',
      ],
      useCases: [
        'Automating complex operational workflows.',
        'Processing, classifying and routing incoming requests.',
        'Coordinating actions across multiple business systems.',
        'Supporting decisions that require information from several sources.',
        'Turning natural-language instructions into structured actions.',
      ],
      related: [CB, TRAXN],
      flow: [
        'Interpret context',
        'Decide within defined boundaries',
        { title: 'Human oversight', sub: 'where it matters' },
        'Act across existing tools',
      ],
      highlight: 2,
    },
    {
      n: '02',
      name: 'Knowledge & retrieval systems',
      title: 'Make your knowledge work harder.',
      paras: [
        'Valuable organisational knowledge is often distributed across documents, databases, applications and the people who understand them.',
        'We build systems that bring these sources together, enabling your teams to access reliable information, ask complex questions and act with confidence.',
        'Answers grounded in your data. Evidence that can be traced to its source.',
      ],
      capabilities: [
        'Retrieval-augmented generation (RAG)',
        'Hybrid semantic and keyword search',
        'Document processing and intelligent ingestion',
        'Knowledge indexing and synchronisation',
        'Natural-language access to structured data',
        'Constrained text-to-SQL',
        'Retrieval evaluation and reranking',
        'Source attribution and answer validation',
      ],
      useCases: [
        'Internal organisational knowledge assistants.',
        'Natural-language access to operational and analytical data.',
        'Intelligent document search and extraction.',
        'Customer and employee support systems.',
        'Research and information discovery across fragmented sources.',
      ],
      related: [CB],
      flow: [
        'Documents and databases',
        'Index and retrieve',
        'Answer grounded in your data',
        { title: 'Evidence', sub: 'traced to its source' },
      ],
      highlight: 3,
    },
    {
      n: '03',
      name: 'Data engineering & infrastructure',
      title: 'Build on solid foundations.',
      paras: [
        'Reliable intelligence depends on reliable data.',
        'We design and modernise the infrastructure that makes organisational data accessible, trustworthy and ready for operational, analytical and AI workloads.',
        'From individual integrations to complex platform migrations, we engineer for reliability, scalability and long-term ownership.',
      ],
      capabilities: [
        'Data platform architecture',
        'Cloud infrastructure',
        'Data pipelines and orchestration',
        'Batch and streaming data processing',
        'Database design and optimisation',
        'Legacy system modernisation and migration',
        'Data quality and validation',
        'Infrastructure automation',
        'API and system integration',
      ],
      useCases: [
        'Consolidating fragmented organisational data.',
        'Modernising legacy data infrastructure.',
        'Preparing existing data platforms for AI applications.',
        'Integrating operational systems and databases.',
        'Building scalable, cost-efficient data processing systems.',
      ],
      related: [CB, TRAXN],
      flow: [
        'Operational systems and databases',
        'Pipelines and integration',
        'Data platform',
        { title: 'Workloads', sub: 'operational, analytical, AI' },
      ],
    },
    {
      n: '04',
      name: 'AI infrastructure & productionisation',
      title: 'Beyond the proof of concept.',
      paras: [
        'Building an impressive AI demonstration is different from building a dependable production system.',
        'We bridge that gap through rigorous evaluation, infrastructure engineering and operational practices that make AI systems reliable, observable and maintainable.',
        'We engineer for the conditions your system will encounter in the real world.',
      ],
      capabilities: [
        'Model selection and integration',
        'AI evaluation frameworks and benchmark datasets',
        'Automated testing and validation',
        'Model and application observability',
        'Inference performance and cost optimisation',
        'Deployment pipelines and release management',
        'Security, access control and data privacy',
        'Error handling and fallback mechanisms',
        'Production monitoring and reliability engineering',
      ],
      useCases: [
        'Taking an existing AI prototype into production.',
        'Evaluating and improving AI system accuracy.',
        'Reducing model inference and infrastructure costs.',
        'Establishing monitoring and evaluation frameworks.',
        'Improving the reliability of existing AI applications.',
      ],
      related: [CB, TRAXN],
      flow: ['Prototype', 'Evaluate', 'Deploy', { title: 'Operate', sub: 'monitor and improve' }],
      highlight: 3,
    },
  ] satisfies Service[],
  engage: {
    title: 'The right engagement for the problem.',
    items: [
      {
        title: 'End-to-end engineering',
        body: 'From understanding the problem to deploying and transferring a working system. We take responsibility for delivery across the entire engineering lifecycle.',
      },
      {
        title: 'Embedded engineering partnerships',
        body: 'Work directly alongside your existing technical team, bringing specialist expertise and additional engineering capability where it is needed.',
      },
      {
        title: 'Discovery & feasibility',
        body: 'Identify commercially meaningful opportunities, evaluate technical approaches and establish whether a proposed solution is worth building.',
      },
    ],
  },
  principles: {
    title: 'Good engineering is good business.',
    items: [
      { title: 'Problem before technology.', body: 'Start with the business problem, not a predetermined technical solution.' },
      { title: 'Speed without compromise.', body: 'Use AI-native development to accelerate engineering while maintaining rigorous standards.' },
      { title: 'No black boxes.', body: 'Build systems that are transparent, observable and understandable.' },
      { title: 'No dependency by design.', body: 'Your systems, your data, your ownership.' },
    ] satisfies Principle[],
  },
  cta: {
    title: "Let's solve something complex.",
    body: ['Speak directly with an engineer about your technical challenges, existing systems and opportunities for AI.'],
    micro: 'No cost. No obligation.',
  },
};

/* ------------------------------------------------------------------ our work */

export const work = {
  meta: {
    title: 'Our work',
    description:
      'Case studies from Softmax Co: Company Brain for Founders and Coders, an embedded engineering partnership with The Machine Learning Institute, and traxn, our own AI-native consumer application.',
  },
  head: {
    title: 'Engineering in practice.',
    lead: 'Real problems. Working systems. Measurable outcomes.',
    paras: [
      'From unlocking organisational knowledge to building and operating our own products, our work reflects a commitment to technical rigour, commercial value and long-term ownership.',
    ],
  },
  figures: 'Fig. 01–03 · Plate 01',
  cta: {
    title: 'Bring us your next challenge.',
    body: [
      'We work with organisations facing complex technical problems, from identifying opportunities for AI to engineering and deploying complete production systems.',
    ],
  },
};

/* ------------------------------------------------------------------ about */

export const about = {
  meta: {
    title: 'About',
    description:
      'Softmax Co is an independent engineering practice in London, working at the intersection of artificial intelligence, data and software engineering. Meet the engineers behind the work.',
  },
  head: {
    title: 'An independent engineering practice.',
    lead: 'Softmax Co is a boutique engineering consultancy working at the intersection of artificial intelligence, data and software engineering.',
    paras: [
      'We bring experienced engineers and frontier AI together to solve complex problems, build dependable systems and deliver measurable outcomes.',
      'We are engineers first. We believe the people who understand the problem should be the people building the solution.',
    ],
  },
  philosophy: {
    title: 'Engineering without unnecessary complexity.',
    paras: [
      'The emergence of frontier AI is changing how software is built and what businesses can achieve with it.',
      'We embrace these capabilities in our own engineering practice and in the systems we build for clients. But technology is never the starting point.',
      'We start with the problem, establish what matters and choose the right approach. Sometimes that means an agentic system. Sometimes it means better data infrastructure or conventional software engineering.',
    ],
    statement: 'What matters is whether it works.',
  },
  people: {
    title: 'The people behind the engineering.',
    lead: 'We bring together complementary expertise across artificial intelligence, data engineering, software and product development.',
    network: {
      label: 'Our wider engineering network',
      body: 'SMC is deeply connected to the Founders and Coders alumni network, a community of 1,000+ software and ML engineers across a multitude of industries.',
    },
  },
  experience: {
    title: 'Experience across industries.',
    lead: 'Our team brings professional experience from consumer technology, financial services, government, education and renewable energy.',
  },
  operate: {
    title: 'Small teams. Direct collaboration.',
    intro: [
      'We work closely with the organisations we support, bringing specialist engineering expertise without unnecessary layers of management.',
      'Our approach combines the speed of AI-native development with the discipline of experienced engineering.',
      'We communicate openly, make technical decisions collaboratively and build with long-term ownership in mind.',
    ],
    items: [
      { title: 'Problem before technology.', body: 'Choose the solution that serves the problem.' },
      { title: 'Speed without compromise.', body: 'Move quickly without sacrificing engineering rigour.' },
      { title: 'No black boxes.', body: 'Build systems that people can understand.' },
      { title: 'No dependency by design.', body: 'Enable clients to own, operate and evolve what we build.' },
    ] satisfies Principle[],
  },
  product: {
    title: 'We build our own products, too.',
    paras: [
      'Our engineering practice extends beyond client engagements.',
      'traxn, our proprietary consumer application, brings together AI-powered goal planning, behavioural tracking and community accountability.',
      'Building and operating our own products gives us first-hand experience of the technical and commercial realities our clients face: making architectural decisions, releasing to real users, managing infrastructure costs and continually improving production systems.',
    ],
  },
  cta: {
    title: 'Good work starts with a conversation.',
    body: ["Tell us what you're working on, what you're trying to solve and where you need engineering expertise."],
  },
};

/* ------------------------------------------------------------------ contact */

export const contactPage = {
  meta: {
    title: 'Contact',
    description:
      'Book a discovery call with Softmax Co. Speak directly with an experienced engineer about your objectives, existing systems and opportunities. No cost, no obligation.',
  },
  head: {
    title: "Let's talk engineering.",
    lead: 'Whether you have a clearly defined technical challenge or are exploring what AI could do for your business, start with a conversation.',
    body: 'Speak directly with an experienced engineer about your objectives, existing systems and opportunities.',
  },
  expect: {
    title: "Tell us what you're working on.",
    ask: {
      label: "During your discovery call, we'll ask about",
      items: [
        'Your biggest technical challenges and bottlenecks.',
        'Your existing systems, infrastructure and constraints.',
      ],
    },
    share: {
      label: "We'll share",
      items: [
        'Potential engineering approaches and opportunities.',
        'Whether SMC is the right engineering partner for your project.',
      ],
    },
  },
  booking: {
    label: 'Booking calendar',
    title: 'Select a time that works for you.',
    frameTitle: 'Book a discovery call with Softmax Co',
    fallback: 'If the calendar does not load, open it in Google Calendar or email',
    open: 'Open in Google Calendar ↗',
  },
};
