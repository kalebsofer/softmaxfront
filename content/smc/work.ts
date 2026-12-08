import type { ChartData, NodeLabel } from '@/components/smc/figures';

/**
 * Case studies for the Softmax Co site. One entry drives the Home cards, the
 * Our work listing, the case study page, its metadata and its social image,
 * so a case study can be added here without new layout code.
 *
 * Every figure keeps its qualifier. Do not add metrics, clients or quotes that
 * have not been approved for publication.
 */

export type Outcome = { figure: string; label: string; qualifier?: string };

export type CaseLogo = { src: string; alt: string; width: number; height: number; size: number };

/** A block of evidence inside a stage of the narrative. */
export type Block =
  | {
      type: 'flow';
      fig: string;
      caption?: string;
      label: string;
      nodes: NodeLabel[];
      highlight?: number;
      /** Flows that record rather than explain drop the "Illustrative" stamp. */
      stamp?: boolean;
      tall?: boolean;
    }
  | { type: 'charts'; charts: Array<{ fig: string; data: ChartData }> }
  | { type: 'features'; items: Array<{ title: string; body: string }> }
  | { type: 'paragraph'; text: string }
  | { type: 'statement'; text: string }
  | { type: 'chips'; label: string; items: string[] }
  | { type: 'link'; label: string; href: string }
  | {
      type: 'workstreams';
      items: Array<{ title: string; body: string; list?: string[] }>;
    }
  /** A bespoke figure, rendered by the registry in components/smc/CaseBlocks.tsx. */
  | { type: 'custom'; id: 'cb-interface' | 'mlx-curriculum' | 'traxn-map'; fig?: string; caption?: string };

export type Stage = { n: string; name: string; paras: string[]; blocks?: Block[] };

export type CaseStudy = {
  slug: string;
  sheet: string;
  /** Short name: breadcrumb, title block, numbering. */
  name: string;
  /** "client": a client engagement. "product": the proprietary product. */
  kind: 'client' | 'product';
  /** Label row on cards and listings. */
  cardTag: string;
  listTag: string;
  /** Label row on the case study page. */
  pageTag: string;
  number: string;
  logo: CaseLogo;
  title: string;
  homeSummary: string;
  listSummary: string;
  homeMetrics: Outcome[];
  listOutcomes: Outcome[];
  capabilities: string[];
  facts: Array<[string, string]>;
  lead: 'schematic' | 'plate' | 'shots';
  overview: { label: string; heading: string; paras: string[] };
  outcomes: Outcome[];
  narrative: { label: string; figures: string };
  stages: Stage[];
  /** The label and title shown on the "next case study" card of the previous page. */
  nextLabel: string;
  next: string;
  meta: { description: string };
  /** One approved, qualified outcome for the social image. */
  social: string;
};

export const seniorTimeChart: ChartData = {
  title: 'Senior leadership time spent answering enquiries',
  unit: 'Minutes per week.',
  ticks: [0, 60, 120, 180, 240],
  rows: [
    { label: 'Before', value: '240', segments: [{ from: 0, to: 240, style: 'ink' }] },
    {
      label: 'After',
      value: '20–30',
      segments: [
        { from: 0, to: 20, style: 'signal' },
        { from: 20, to: 30, style: 'signal-range' },
      ],
    },
  ],
};

export const enquiryTimeChart: ChartData = {
  title: 'Time to handle one enquiry',
  unit: 'Minutes.',
  ticks: [0, 2, 4, 6, 8, 10],
  rows: [
    { label: 'Before', value: '5–10', segments: [{ from: 5, to: 10, style: 'ink' }] },
    { label: 'After', value: '1–2', segments: [{ from: 1, to: 2, style: 'signal' }] },
  ],
};

const interviewCapacityChart: ChartData = {
  title: 'Daily interview capacity',
  unit: 'Interviews per day.',
  ticks: [0, 2, 4, 6, 8, 10],
  rows: [
    {
      label: 'Before',
      value: '3–4',
      segments: [
        { from: 0, to: 3, style: 'ink' },
        { from: 3, to: 4, style: 'ink-range' },
      ],
    },
    { label: 'After', value: '10', segments: [{ from: 0, to: 10, style: 'signal' }] },
  ],
};

export const TRAXN_PRODUCT_URL = '/traction';

export const caseStudies: CaseStudy[] = [
  {
    slug: 'company-brain',
    sheet: '04',
    name: 'Company Brain',
    kind: 'client',
    cardTag: 'Founders and Coders / Client engagement',
    listTag: 'Client engagement / Founders and Coders',
    pageTag: 'Founders and Coders / Client engagement / Flagship',
    number: '01 · Company Brain',
    logo: {
      src: '/smc/logos/founders-and-coders.png',
      alt: 'Founders and Coders logo',
      width: 705,
      height: 705,
      size: 30,
    },
    title: 'Unlocking organisational knowledge with production AI.',
    homeSummary:
      'A hybrid intelligence system connecting internal knowledge and operational data, enabling junior staff to resolve complex enquiries independently.',
    listSummary:
      'A hybrid intelligence system connecting organisational knowledge and live operational data. Company Brain enables junior staff to resolve complex enquiries independently, reducing reliance on senior leadership.',
    homeMetrics: [
      { figure: '~90%', label: 'reduction in senior leadership time spent answering enquiries' },
      { figure: '5×', label: 'faster enquiry handling, based on midpoint timings' },
      { figure: '3 mo', label: 'from discovery to production' },
    ],
    listOutcomes: [
      { figure: '~90%', label: 'reduction in senior leadership time spent answering enquiries' },
      { figure: '5×', label: 'faster enquiry handling', qualifier: 'Based on midpoint timings.' },
      { figure: '3 mo', label: 'from discovery to production' },
    ],
    capabilities: ['Agentic AI', 'RAG', 'Text-to-SQL', 'Data integration', 'AI evaluation'],
    facts: [
      ['Client', 'Founders and Coders'],
      ['Engagement', 'Client engagement'],
      ['Period', '1 August to 1 November 2026'],
      ['Status', 'Live in production'],
    ],
    lead: 'schematic',
    overview: {
      label: 'Client and challenge',
      heading: 'A training provider where the answers sat with two people.',
      paras: [
        'Founders and Coders is a technical training provider with 13 years of experience developing software engineers and, more recently, machine learning engineers. It operates five concurrent apprenticeship cohorts, each training one day per week, with approximately 100 students.',
        'The CEO, CTO and four apprentice engineers are supported by embedded SMC expertise. Hundreds of applicants and dozens of prospective employer partners add to the volume of enquiries.',
      ],
    },
    outcomes: [
      {
        figure: '~90%',
        label: 'reduction in senior leadership time spent answering enquiries',
        qualifier: 'Senior time, not escalation frequency.',
      },
      { figure: '5×', label: 'faster enquiry handling', qualifier: 'Based on midpoint timings.' },
      {
        figure: '100%',
        label: 'accuracy against the labelled golden dataset',
        qualifier: 'On the golden dataset only.',
      },
      { figure: '3 months', label: 'from discovery to production' },
    ],
    narrative: { label: 'The engagement', figures: 'Fig. 02–07' },
    stages: [
      {
        n: '01',
        name: 'Understand',
        paras: [
          'Organisational knowledge was spread across internal documentation, operational databases and senior leadership expertise. Answering complex enquiries required interpreting programme requirements and navigating multiple information sources, often escalating to the CEO or CTO.',
          'SMC set out to make that knowledge accessible, reliable and actionable, enabling junior staff to resolve enquiries independently.',
        ],
        blocks: [
          {
            type: 'flow',
            fig: 'Fig. 02 · Before',
            caption: 'The path of a complex enquiry before Company Brain.',
            label: 'Path of a complex enquiry before Company Brain',
            nodes: [
              'Complex enquiry',
              'Interpret programme requirements',
              'Navigate multiple information sources',
              { title: 'Escalate', sub: 'to the CEO or CTO' },
            ],
          },
        ],
      },
      {
        n: '02',
        name: 'Validate',
        paras: [
          'SMC and the internal team developed a labelled golden dataset of representative enquiries and expected responses. The CEO and CTO evaluated an initial prototype to establish confidence in its ability to interpret organisational context and produce accurate, evidence-backed answers.',
        ],
        blocks: [
          {
            type: 'flow',
            fig: 'Fig. 03 · Validation',
            label: 'Validation of the prototype',
            tall: true,
            nodes: [
              { title: 'Labelled golden dataset', sub: 'enquiries and expected responses' },
              'Initial prototype',
              { title: 'Evaluation', sub: 'by the CEO and CTO' },
            ],
          },
        ],
      },
      {
        n: '03',
        name: 'Build',
        paras: [
          'SMC engineered a hybrid intelligence system connecting internal Notion and Google Docs documentation and live PostgreSQL operational data. Company Brain decomposes enquiries, determines which sources are needed and combines results into a coherent, source-backed response.',
          'The architecture incorporates retrieval-augmented generation (RAG), constrained text-to-SQL, automated validation and safeguards against unsupported answers.',
        ],
        blocks: [{ type: 'custom', id: 'cb-interface', fig: 'Fig. 04 · Interface' }],
      },
      {
        n: '04',
        name: 'Deploy',
        paras: [
          'Company Brain was deployed as a controlled-access tool within existing operational workflows. Apprentice engineers review every response before communicating it to the original enquirer, retaining human oversight as organisational knowledge changes.',
          'The system reached production within three months.',
        ],
        blocks: [
          {
            type: 'flow',
            fig: 'Fig. 05 · In operation',
            caption: 'Every response is reviewed by a person.',
            label: 'Company Brain in operation',
            highlight: 2,
            nodes: [
              'Enquiry',
              { title: 'Company Brain', sub: 'source-backed response' },
              { title: 'Junior Staff', sub: 'reviews every response' },
              'Reply to the enquirer',
            ],
          },
        ],
      },
      {
        n: '05',
        name: 'Measure & transfer',
        paras: [
          'Enquiry handling shifted from 5–10 minutes of senior time to 1–2 minutes of junior time. Senior involvement fell from four hours per week to 20–30 minutes. The system achieved 100% accuracy against the labelled golden dataset.',
          'Internal apprentice engineers now maintain the system, with occasional specialist SMC support.',
        ],
        blocks: [
          {
            type: 'charts',
            charts: [
              { fig: 'Fig. 06', data: seniorTimeChart },
              { fig: 'Fig. 07', data: enquiryTimeChart },
            ],
          },
        ],
      },
    ],
    nextLabel: 'Founders and Coders / Client engagement',
    next: 'mlx',
    meta: {
      description:
        'How Softmax Co built Company Brain for Founders and Coders: a hybrid intelligence system that cut senior leadership time on enquiries by about 90%, in production within three months.',
    },
    social: '~90% less senior time on enquiries',
  },
  {
    slug: 'mlx',
    sheet: '05',
    name: 'MLX',
    kind: 'client',
    cardTag: 'MLX / Client engagement',
    listTag: 'Client engagement / MLX',
    pageTag: 'MLX / Client engagement',
    number: '02 · The Machine Learning Institute',
    logo: {
      src: '/smc/logos/machine-learning-institute.png',
      alt: 'The Machine Learning Institute logo',
      width: 1313,
      height: 539,
      size: 32,
    },
    title: 'Scaling the recruitment and development of machine learning engineers.',
    homeSummary:
      'An embedded engineering partnership spanning technical recruitment, specialist curriculum development and practical engineering workshops.',
    listSummary:
      'An embedded engineering partnership combining technical recruitment, specialist curriculum development and practical workshops, expanding organisational capacity and technical capability.',
    homeMetrics: [
      { figure: '4×', label: 'as many candidate interviews as the previous recruitment cycle' },
      { figure: '20', label: 'technical workshops delivered' },
      { figure: '4', label: 'specialist curriculum modules developed' },
    ],
    listOutcomes: [
      { figure: '4×', label: 'as many candidate interviews as the preceding recruitment cycle' },
      { figure: '20', label: 'technical workshops delivered' },
      { figure: '4', label: 'specialist curriculum modules developed' },
    ],
    capabilities: [
      'Embedded engineering',
      'Process optimisation',
      'Machine learning',
      'Technical enablement',
    ],
    facts: [
      ['Client', 'The Machine Learning Institute (MLX)'],
      ['Engagement', 'Client engagement'],
      ['Period', '10 weeks, September to November 2026'],
      ['Model', 'Embedded engineering partnership'],
    ],
    lead: 'plate',
    overview: {
      label: 'Overview',
      heading: 'Embedded in recruitment and teaching.',
      paras: [
        'The Machine Learning Institute develops machine learning engineers through applied technical education and practical engineering experience.',
        'SMC partnered with MLX to scale technical recruitment, develop specialist curriculum and deliver hands-on engineering workshops.',
      ],
    },
    outcomes: [
      {
        figure: '4×',
        label: 'as many candidate interviews as the previous recruitment cycle',
        qualifier: 'Total interviews, not daily capacity.',
      },
      { figure: '20', label: 'open technical workshops delivered' },
      { figure: '4', label: 'specialist curriculum modules developed' },
      {
        figure: '~300',
        label: 'workshop attendances',
        qualifier: 'Attendances, not unique individuals.',
      },
    ],
    narrative: { label: 'The engagement', figures: 'Fig. 01–03' },
    stages: [
      {
        n: '01',
        name: 'Understand',
        paras: [
          'Candidates previously underwent separate personal and technical interviews with the CEO and CTO. Senior availability constrained recruitment capacity.',
          'MLX also required specialist engineering expertise to develop curriculum reflecting contemporary machine learning and agentic systems.',
        ],
        blocks: [
          {
            type: 'flow',
            fig: 'Fig. 01 · Before',
            caption: 'Two interviews per candidate, with the CEO and CTO.',
            label: 'Interview process before the engagement',
            nodes: ['Candidate', 'Personal interview', 'Technical interview'],
          },
        ],
      },
      {
        n: '02',
        name: 'Validate',
        paras: [
          'SMC identified an opportunity to consolidate the two interview stages into one extended assessment covering personal suitability and technical competency.',
          'The educational workstream focused on four technical areas, from fundamental architecture to modern agentic systems.',
        ],
        blocks: [
          {
            type: 'flow',
            fig: 'Fig. 02 · After',
            caption: 'One assessment replaces two. A process redesign, not AI automation.',
            label: 'Interview process after the redesign',
            highlight: 1,
            tall: true,
            nodes: [
              'Candidate',
              {
                title: 'One extended assessment',
                sub: 'personal suitability and technical competency',
              },
            ],
          },
        ],
      },
      {
        n: '03',
        name: 'Build',
        paras: ['Three workstreams ran side by side.'],
        blocks: [
          {
            type: 'workstreams',
            items: [
              {
                title: 'Technical recruitment',
                body: 'SMC redesigned and assumed responsibility for candidate interviews, combining both assessment stages into one comprehensive interview.',
              },
              {
                title: 'Curriculum',
                body: 'SMC developed four specialist modules, each delivered to an average of 25 engineers.',
                list: [
                  'Production ML',
                  'Retrieval and context engineering',
                  'Transformers from first principles',
                  'Software machines (Frontier ML)',
                ],
              },
              {
                title: 'Workshops',
                body: 'SMC designed and delivered open introductory workshops covering all four curriculum areas, twice weekly for ten weeks, with an average of 15 attendees per workshop.',
              },
            ],
          },
          { type: 'custom', id: 'mlx-curriculum' },
        ],
      },
      {
        n: '04',
        name: 'Deploy',
        paras: [
          'SMC embedded directly into MLX’s recruitment and educational operations. Daily interview capacity increased from three to four interviews to ten, with SMC conducting interviews independently over an extended recruitment period.',
          'Curriculum delivery was supported by open technical workshops.',
        ],
        blocks: [{ type: 'charts', charts: [{ fig: 'Fig. 03', data: interviewCapacityChart }] }],
      },
      {
        n: '05',
        name: 'Measure & transfer',
        paras: [
          'MLX interviewed four times as many candidates as in the preceding recruitment cycle, allowing it to assess a wider candidate pool whilst raising selection standards.',
          'SMC delivered four specialist modules and 20 workshops, expanding access to contemporary machine learning engineering knowledge.',
        ],
        blocks: [
          {
            type: 'statement',
            text: 'This engagement demonstrates embedded engineering expertise and capability development rather than AI automation.',
          },
        ],
      },
    ],
    nextLabel: 'MLX / Client engagement',
    next: 'traxn',
    meta: {
      description:
        'How Softmax Co embedded with The Machine Learning Institute (MLX) to redesign technical recruitment, develop four specialist curriculum modules and deliver 20 engineering workshops.',
    },
    social: '4× as many candidate interviews',
  },
  {
    slug: 'traxn',
    sheet: '06',
    name: 'traxn',
    kind: 'product',
    cardTag: 'Proprietary product',
    listTag: 'Proprietary product / Designed, built and operated by SMC',
    pageTag: 'Proprietary product / Designed, built and operated by SMC',
    number: '03 · traxn',
    logo: { src: '/smc/logos/traxn.svg', alt: 'traxn logo', width: 3233, height: 850, size: 20 },
    title: 'Building and scaling an AI-native consumer application.',
    homeSummary:
      'Designed, engineered and operated by SMC, traxn brings together intelligent goal planning, behavioural tracking and community accountability.',
    listSummary:
      'A consumer product bringing together intelligent goal planning, behavioural tracking and community accountability. Built using AI-native engineering practices, with a focus on scalable infrastructure and cost efficiency.',
    homeMetrics: [
      { figure: '10,000+', label: 'Android installs in a 22-day acquisition experiment' },
      { figure: 'Below £100', label: 'monthly compute and hosting costs at peak usage' },
    ],
    listOutcomes: [
      { figure: '10,000+', label: 'Android installs in a 22-day acquisition experiment' },
      { figure: 'Below £100', label: 'monthly compute and hosting costs at peak usage' },
    ],
    capabilities: [
      'AI product engineering',
      'Mobile engineering',
      'Data infrastructure',
      'Production AI',
    ],
    facts: [
      ['Product', 'traxn'],
      ['Type', 'Proprietary product'],
      ['Role', 'Designed, built and operated by SMC'],
      ['Discipline', 'AI product engineering'],
    ],
    lead: 'shots',
    overview: {
      label: 'Overview',
      heading: 'From a personal ambition to a habit that can be tracked.',
      paras: [
        'traxn is an AI-powered consumer application that helps people turn personal ambitions into actionable, trackable habits. Conversational AI guides users from a goal to a personalised plan of action.',
        'An adaptive notification system learns from user behaviour to support consistency and engagement. Personal tracking and community accountability complement these capabilities.',
      ],
    },
    outcomes: [
      {
        figure: '10,000+',
        label: 'Android installs in a 22-day acquisition experiment',
        qualifier: 'Installs, not active users.',
      },
      {
        figure: 'Below £100',
        label: 'monthly compute and hosting costs at peak usage',
        qualifier: 'Not total operating expenditure.',
      },
    ],
    narrative: { label: 'The product', figures: 'Fig. 02–04' },
    stages: [
      {
        n: '01',
        name: 'Understand',
        paras: [
          'Translating ambitious goals into sustainable daily actions is challenging. SMC identified an opportunity to bridge personal ambition and daily execution through intelligent planning, adaptive engagement and community accountability in one product.',
        ],
      },
      {
        n: '02',
        name: 'Validate',
        paras: [
          'SMC adopted an evidence-led approach, releasing functionality to real users and using behavioural data to inform engineering and product decisions.',
          'An early acquisition experiment generated over 10,000 Android installs in 22 days, informing improvements to onboarding, everyday tracking and engagement.',
        ],
        blocks: [
          {
            type: 'flow',
            fig: 'Fig. 02 · Evidence loop',
            label: 'Evidence-led product loop',
            nodes: [
              'Release to real users',
              'Behavioural data',
              'Engineering and product decisions',
              'Improved onboarding, tracking and engagement',
            ],
          },
        ],
      },
      {
        n: '03',
        name: 'Build',
        paras: [
          'SMC engineered the complete product ecosystem, spanning mobile applications, backend services, AI integrations and production infrastructure. Core capabilities include:',
        ],
        blocks: [
          {
            type: 'features',
            items: [
              {
                title: 'Intelligent goal planning',
                body: 'Conversational AI turns goals into actionable, measurable habits.',
              },
              {
                title: 'Adaptive notifications',
                body: 'A notification system learns from user behaviour and adapts engagement to personal routines.',
              },
              {
                title: 'Behavioural tracking',
                body: 'Flexible measurement types and schedules, journaling and mood tracking.',
              },
              {
                title: 'Community infrastructure',
                body: 'Shared goals, collective progress, social interactions and hosted communities.',
              },
              {
                title: 'Cost-efficient architecture',
                body: 'Infrastructure designed for scalability, application performance and low compute and hosting overhead.',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'AI-native engineering workflows supported implementation, with human oversight of architecture, testing and production releases.',
          },
          {
            type: 'custom',
            id: 'traxn-map',
            fig: 'Fig. 03 · System architecture',
            caption: 'One app, one API, one EU database. The orange line is the main route.',
          },
          {
            type: 'flow',
            fig: 'Fig. 04 · One tap, end to end',
            label: 'One tap, end to end',
            stamp: false,
            highlight: 2,
            nodes: [
              { title: 'Tick a habit', sub: 'on your phone' },
              { title: 'Signed request', sub: 'HTTPS + token' },
              { title: 'API checks it', sub: 'who, what, when' },
              { title: 'Saved in the EU', sub: 'one transaction' },
              { title: 'Momentum updates', sub: 'friends see it' },
            ],
          },
        ],
      },
      {
        n: '04',
        name: 'Deploy',
        paras: [
          'The product targets a cross-device ecosystem covering iOS, Android, Apple Watch, Android Watch, iPad and Android tablets. Engineering addressed low-end device performance, concurrent community activity and infrastructure efficiency.',
        ],
        blocks: [
          {
            type: 'chips',
            label: 'Target device categories',
            items: ['iOS', 'Android', 'Apple Watch', 'Android Watch', 'iPad', 'Android tablets'],
          },
        ],
      },
      {
        n: '05',
        name: 'Measure & transfer',
        paras: [
          'As a proprietary product, traxn demonstrates full lifecycle ownership rather than client handover. SMC combines product discovery, technical architecture, production operations and acquisition experiments, maintaining compute and hosting costs below £100 per month at peak usage.',
        ],
        blocks: [{ type: 'link', label: 'Visit the traxn product page ↗', href: TRAXN_PRODUCT_URL }],
      },
    ],
    nextLabel: 'traxn / Proprietary product',
    next: 'company-brain',
    meta: {
      description:
        'How Softmax Co designed, built and operates traxn, an AI-native consumer application: 10,000+ Android installs in a 22-day acquisition experiment, with compute and hosting below £100 a month at peak usage.',
    },
    social: '10,000+ Android installs in 22 days',
  },
];

export const caseStudy = (slug: string) => caseStudies.find((study) => study.slug === slug);
export const casePath = (slug: string) => `/work/${slug}`;
