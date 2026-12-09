/**
 * Single source of truth for everything the site says.
 *
 * Every fact here comes from Nevena's own records: the brief for this redesign,
 * the VU Diploma Supplement, the University of Belgrade transcript, the MSc
 * thesis (30 June 2022) and the 2019 undergraduate diatom paper.
 * If something is not documented in one of those, it does not go in here.
 */

export const site = {
  name: 'Nevena Pančić',
  nickname: 'Neve',
  role: 'Biologist · Environmental researcher · Software engineer',
  location: 'Amsterdam, Netherlands',
  email: 'nevenapancic97@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pancic/',
  github: 'https://github.com/nevenapancic',
  cv: { href: '/Nevena_Pancic_CV.pdf', label: 'Download CV' },
  url: 'https://neve-story.vercel.app',
} as const;

export const nav = [
  { id: 'research', label: 'Research' },
  { id: 'software', label: 'Software' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const;

export const hero = {
  kicker: 'Biology · Ecology · Environmental research · Software engineering',
  titleLead: 'Understanding the environment.',
  titleTail: 'Building tools for change.',
  subtitle:
    'I am a biologist and software engineer based in Amsterdam, working at the intersection of environmental research, data and technology. My background spans freshwater biological monitoring, ecological fieldwork, environmental management and full-stack software development.',
  portrait: {
    src: '/media/life/amsterdam-canal.webp',
    width: 1052,
    height: 1100,
    alt: 'Nevena standing by a canal in Amsterdam, wind in her hair.',
    caption: 'Fig. 1 — The author beside an Amsterdam waterway, a habitat she finds professionally interesting.',
  },
};

/** The twenty-second version, for anyone in a hurry. */
export const glance = [
  { label: 'Education', value: 'BSc Biology (Ecology), University of Belgrade · MSc Environment & Resource Management, VU Amsterdam', href: '#education' },
  { label: 'Freshwater', value: 'Biological monitoring at the Serbian Environmental Protection Agency: macroinvertebrates, phytoplankton, diatoms', href: '#research-sepa' },
  { label: 'BSc thesis', value: 'Epizoic diatoms on green frogs in the Deliblato Sands reserve: 72 taxa recorded by DIC microscopy', href: '#research-diatoms' },
  { label: 'Independent fieldwork', value: '17 face-to-face farmer interviews in Western Serbia, analysed in R (Wilcoxon rank-sum)', href: '#research-loznica' },
  { label: 'Engineering', value: 'Software Engineer at CarbonLeap, building software for transport decarbonization', href: '#software' },
  { label: 'Teaching', value: 'Biology teacher in Belgrade; programming teacher in Amsterdam, Barcelona and London', href: '#teaching' },
] as const;

export type Discipline = 'ecology' | 'teaching' | 'software';

export const disciplineLabel: Record<Discipline, string> = {
  ecology: 'Ecology & environment',
  teaching: 'Teaching',
  software: 'Software',
};

/** Stations along the "transect", oldest first. */
export const transect: { year: string; title: string; place: string; discipline: Discipline }[] = [
  { year: '2016', title: 'BSc Biology, ecology module', place: 'University of Belgrade', discipline: 'ecology' },
  { year: '2019', title: 'BSc thesis: diatoms on frog skin', place: 'Deliblato Sands', discipline: 'ecology' },
  { year: '2020', title: 'Freshwater biological monitoring', place: 'Serbian Environmental Protection Agency', discipline: 'ecology' },
  { year: '2021', title: 'High-school biology teacher', place: 'XIV Belgrade Grammar School', discipline: 'teaching' },
  { year: '2021', title: 'MSc Environment & Resource Management', place: 'Vrije Universiteit Amsterdam', discipline: 'ecology' },
  { year: '2022', title: 'Field research with 17 farmers', place: 'Loznica, Western Serbia', discipline: 'ecology' },
  { year: '2024', title: 'AI Software Engineering bootcamp, then teaching it', place: 'Le Wagon', discipline: 'teaching' },
  { year: '2024', title: 'Full-stack software engineer', place: 'Miyagami', discipline: 'software' },
  { year: '2026', title: 'Software for decarbonization', place: 'CarbonLeap', discipline: 'software' },
];

export const bridge = {
  title: 'A transect, not a career change',
  lead:
    'In ecology, a transect is a line you walk and sample along to see how things change. Mine runs from a microscope in Belgrade to a codebase in Amsterdam, and every station along it is still in use.',
  points: [
    {
      from: 'Biology',
      text: 'I started in biology because I wanted to understand, and protect, living systems. It taught me to observe carefully, sample consistently and respect what the data can and cannot say.',
    },
    {
      from: 'Environmental management',
      text: 'I studied environmental management because ecological problems never arrive alone: they come with people, livelihoods, economics and policy attached.',
    },
    {
      from: 'Software engineering',
      text: 'I moved into software because good tools turn complex scientific and operational knowledge into something people can actually use, verify and act on.',
    },
  ],
};

// ---------------------------------------------------------------------------
// Research case studies
// ---------------------------------------------------------------------------

export type Photo = { src: string; width: number; height: number; alt: string; caption: string };

export type CaseStudy = {
  id: string;
  number: string;
  kicker: string;
  title: string;
  standfirst: string;
  meta: { label: string; value: string }[];
  methods: string[];
  context: string[];
  objective: { label: string; text: string }[];
  contribution: string[];
  results: { intro?: string; items: string[]; note?: string };
  stats?: { value: string; label: string }[];
};

export const research: { intro: string; cases: CaseStudy[] } = {
  intro:
    'Three projects, three scales: the organisms that tell us how healthy a river is, the microscopic communities living on a frog, and the farming landscape around a contested river valley.',
  cases: [
    {
      id: 'research-sepa',
      number: '01',
      kicker: 'Freshwater monitoring · Laboratory',
      title: 'Freshwater biological monitoring',
      standfirst:
        'Reading the condition of rivers and lakes from the organisms that live in them.',
      meta: [
        { label: 'Institution', value: 'Serbian Environmental Protection Agency (SEPA), Belgrade' },
        { label: 'Period', value: 'September 2020 – February 2021' },
        { label: 'Role', value: 'Laboratory Assistant / Research Intern' },
      ],
      methods: ['Benthic macroinvertebrate analysis', 'Phytoplankton analysis', 'Diatom analysis', 'Microscopy', 'Biological sample examination'],
      context: [
        'Chemical measurements describe a river at the moment a sample is taken. The organisms living in it integrate conditions over weeks, months and seasons. That is why biological monitoring sits alongside chemistry in assessing freshwater ecosystems.',
        'At SEPA, the national environmental protection agency of Serbia, biological samples from surface waters are examined in the laboratory and used in water-quality assessment and environmental reporting.',
      ],
      objective: [
        { label: 'Monitoring objective', text: 'Use biological parameters to support the assessment of freshwater ecosystem condition and water-quality reporting.' },
      ],
      contribution: [
        'Examined and analysed biological material from freshwater monitoring: benthic macroinvertebrates, phytoplankton (planktonic algae) and diatoms (siliceous algae).',
        'Worked with samples used to assess freshwater ecosystem condition and to support water-quality classification and environmental reporting.',
        'Learned first-hand how different organism groups act as indicators of freshwater condition, and why consistent sample examination and identification matter when interpreting environmental quality.',
      ],
      results: {
        items: [
          'This was routine monitoring rather than a stand-alone study, so there is no result set of my own to report. My work fed into the agency’s monitoring and reporting.',
        ],
      },
    },
    {
      id: 'research-diatoms',
      number: '02',
      kicker: 'BSc thesis · Field sampling · Microscopy',
      title: 'Diatoms on green frog skin',
      standfirst:
        'Which microscopic algae live on the highly mucous skin of green frogs (*Pelophylax esculentus* complex) in Serbia?',
      meta: [
        { label: 'Institution', value: 'Faculty of Biology, University of Belgrade' },
        { label: 'Supervisor', value: 'Dr. Jelena Krizmanić' },
        { label: 'Year', value: '2019' },
        { label: 'Type', value: 'BSc thesis, part of a broader departmental study on epizoic diatoms' },
        { label: 'Site', value: 'Special Nature Reserve Deliblato Sands (Stevanove ravnice), north-east Serbia' },
      ],
      methods: ['Field sampling', 'Chemical oxidation (HCl, KMnO₄)', 'Centrifugation', 'Permanent slides in Naphrax®', 'DIC microscopy', 'Taxonomic identification'],
      context: [
        'Diatoms (Bacillariophyta) are among the most diverse and ecologically important groups of phytoplankton and phytobenthos, and they are widely used as indicators of water quality. Algae can also live on the surface of animals. These epizoic communities are known from sponges, molluscs and crustaceans, and also from vertebrates.',
        'Green frogs of the *Pelophylax esculentus* complex are aquatic or live along the banks of water bodies. Their thin, mucous skin is a potential living surface for diatoms.',
      ],
      objective: [
        { label: 'Aim', text: 'Provide a quantitative analysis of diatom communities on the skin of green frogs (*Pelophylax ridibundus* and *P. esculentus*).' },
      ],
      contribution: [
        'Took part in field sampling in the Special Nature Reserve Deliblato Sands. Frogs were caught without harm, and the stratum corneum was sampled by gentle scraping and rinsing with distilled water.',
        'Prepared samples in the laboratory: chemical treatment, centrifugation and washing, then permanent slides mounted in Naphrax®.',
        'Examined the slides with a Zeiss AxioImager M.1 microscope with DIC optics (×1000 and ×1600) and AxioVision 4.8 software, and wrote up the results.',
      ],
      results: {
        intro: 'Across four skin samples:',
        items: [
          '72 diatom taxa were recorded.',
          'Five taxa occurred in all four samples: *Achnanthidium minutissimum* var. *minutissimum*, *Cymbella affinis*, *Encyonema minutum*, *Geissleria decussis* and *Nitzschia fonticola*.',
          '*Fragilaria neointermedia* was the most frequent species overall. The most frequent genera were *Nitzschia*, *Geissleria*, *Gomphonema*, *Fragilaria*, *Cymbella* and *Navicula*.',
          'The habitat preferences of the recorded taxa suggest the communities were transferred from the surrounding swamp water and benthic plants to the frogs’ skin. Frog skin may serve as a substrate for diatoms, possibly in a mutual relationship.',
        ],
        note: 'The permanent slides (nos. 5770, 5771, 5772, 5777) are kept in the slide collection of the Institute of Botany, Faculty of Biology, University of Belgrade.',
      },
      stats: [
        { value: '72', label: 'diatom taxa' },
        { value: '4', label: 'skin samples' },
        { value: '2', label: 'host species' },
        { value: '5', label: 'taxa in every sample' },
      ],
    },
    {
      id: 'research-loznica',
      number: '03',
      kicker: 'Independent field research · Mixed methods',
      title: 'Agricultural change and its socio-environmental impacts',
      standfirst:
        'Patterns and drivers of agricultural change and their socio-environmental impacts in the region of Loznica, Western Serbia.',
      meta: [
        { label: 'Institution', value: 'Vrije Universiteit Amsterdam, MSc thesis' },
        { label: 'Year', value: '2021 – 2022 (thesis submitted June 2022)' },
        { label: 'Supervisors', value: 'Prof. dr. ir. Peter H. Verburg · Dr. Julian Helfenstein' },
        { label: 'Site', value: 'Gornje Nedeljice and Donje Nedeljice, Jadar valley, Loznica' },
      ],
      methods: ['Fieldwork', 'Face-to-face interviews', 'Mixed-methods questionnaire', 'Wilcoxon rank-sum test', 'R / RStudio', 'Excel', 'Qualitative analysis'],
      context: [
        'Under pressure from climate change, water scarcity and development, farming is intensifying in some European regions and declining in others. The Jadar valley near Loznica is a livestock and crop-producing area. It is also the site of the proposed Jadar lithium mining project, which is expected to have environmental consequences for local agriculture, including for the river Jadar on which farms depend.',
        'The study used the farm-management questionnaire of SIPATH, a European project on sustainable intensification of agriculture led by Agroscope, WSL and Vrije Universiteit Amsterdam. I adapted it to the local context.',
      ],
      objective: [
        { label: 'Main question', text: 'How have agricultural practices changed in the Jadar valley during the last 20 years?' },
        { label: 'Second question', text: 'What are the potential perceived effects of the proposed Jadar mining project on the local agricultural community?' },
      ],
      contribution: [
        'Planned and carried out the fieldwork independently. I recruited farmers at random from the municipality’s list of registered farmers and conducted 17 face-to-face interviews, recorded with participants’ consent.',
        'Adapted the questionnaire to the local context and added a section, designed for this thesis, on perceived impacts of the proposed mine.',
        'Analysed the quantitative and qualitative data and interpreted the findings in their local socio-environmental context.',
      ],
      results: {
        items: [
          'Agriculture intensified. The average operated farm area roughly doubled, from 9.15 to 18.56 ha (p < 0.01), crop diversity increased (p = 0.02), and farms adopted on average 3.5 new technologies, mostly machinery.',
          'This was not sustainable intensification. Nitrogen use did not change (≈245 kg N/ha, p = 0.59), pesticide use did not decrease, and no farm had an ecological focus area or a certification label.',
          'Most farms were family dairy farms: 11 of 17 were mainly milk producers.',
          'On the mine, 16 of 17 farmers completely disagreed that it would bring prosperity to the region. Farms reported a high dependence on groundwater (6.53 on a 7-point scale).',
        ],
        note: 'Limitations noted in the thesis: a small sample (n = 17), random selection that may not cover every farm type, and limited public information about the mining project.',
      },
      stats: [
        { value: '17', label: 'farmer interviews' },
        { value: '2', label: 'villages' },
        { value: '20', label: 'years of change' },
        { value: '8', label: 'questionnaire sections' },
      ],
    },
  ],
};

/** Figure data, transcribed from the original 2019 data table. Values are % of valves counted per sample. */
export const diatomTable = {
  samples: [
    { slide: '5770', frog: '167' },
    { slide: '5771', frog: '168' },
    { slide: '5772', frog: '169' },
    { slide: '5777', frog: '173' },
  ],
  rows: [
    { taxon: 'Fragilaria neointermedia', values: [null, 11.48, 18.27, 19.08] },
    { taxon: 'Achnanthidium minutissimum var. minutissimum', values: [15.17, 17.21, 7.64, 7.73] },
    { taxon: 'Encyonema minutum', values: [7.46, 24.59, 9.3, 0.97] },
    { taxon: 'Staurosira venter', values: [18.91, null, null, 7.73] },
    { taxon: 'Fragilaria capucina', values: [22.38, null, null, null] },
    { taxon: 'Cymbella affinis', values: [6.47, 11.48, 1.99, 0.97] },
    { taxon: 'Halamphora veneta', values: [null, null, 14.95, 0.72] },
    { taxon: 'Lemnicola hungarica', values: [null, null, 13.62, 0.24] },
    { taxon: 'Encyonema ventricosum', values: [8.21, null, null, 0.97] },
    { taxon: 'Melosira varians', values: [1.24, 7.38, null, 0.48] },
    { taxon: 'Gomphonema truncatum', values: [2, 3.28, 3.65, null] },
    { taxon: 'Cocconeis placentula', values: [null, null, 4.65, 3.62] },
    { taxon: 'Geissleria decussis', values: [2.98, 1.64, 1.99, 0.48] },
    { taxon: 'Nitzschia fonticola', values: [1, 1.64, 1.99, 0.48] },
  ] as { taxon: string; values: (number | null)[] }[],
};

export const diatomProtocol = [
  { step: 'Sample', detail: 'Skin scraped gently and rinsed with distilled water in the field' },
  { step: 'Oxidise', detail: 'KMnO₄ for 24 h, then hot 37% HCl in a water bath' },
  { step: 'Wash', detail: 'Centrifuged at 2500 rpm, repeated until pH 6–7' },
  { step: 'Mount', detail: 'Dried on coverslips, permanent slides in Naphrax®' },
  { step: 'Observe', detail: 'Zeiss AxioImager M.1, DIC optics, ×1000 / ×1600' },
  { step: 'Identify', detail: 'Taxa identified and their relative abundance recorded' },
];

/** Thesis Table 1. Means for 17 farms; both time points from the 2022 interviews. */
export const farmChange = [
  { indicator: 'Operated farm area', unit: 'ha', past: 9.15, present: 18.56, p: '< 0.01', significant: true, sdPast: 9.6, sdPresent: 10.58 },
  { indicator: 'Leased land', unit: 'ha', past: 4.29, present: 10.82, p: '0.01', significant: true, sdPast: 9.6, sdPresent: 6.77 },
  { indicator: 'Own land', unit: 'ha', past: 4.85, present: 7.73, p: '0.02', significant: true, sdPast: 1.88, sdPresent: 4.94 },
  { indicator: 'Crop diversity', unit: '', past: 4.53, present: 5.53, p: '0.02', significant: true, sdPast: 1.42, sdPresent: 1.46 },
  { indicator: 'Livestock units', unit: 'LU', past: 17.28, present: 20.06, p: '0.24', significant: false, sdPast: 16.52, sdPresent: 11.92 },
  { indicator: 'Off-farm work', unit: '%', past: 31.47, present: 9.82, p: '0.06', significant: false, sdPast: 37.41, sdPresent: 18.52 },
  { indicator: 'Nitrogen intensity', unit: 'kg N/ha', past: 247.94, present: 244.94, p: '0.59', significant: false, sdPast: 114.91, sdPresent: 89.05 },
];

export const monitoringGroups = [
  { name: 'Benthic macroinvertebrates', note: 'Insect larvae, worms, snails and crustaceans living on the riverbed' },
  { name: 'Phytoplankton', note: 'Free-floating microscopic algae of the water column' },
  { name: 'Diatoms', note: 'Siliceous algae with glass-like cell walls, identified by their structure' },
];

export const fieldPhotos: Photo[] = [
  { src: '/media/field/gornje-nedeljice-sign.webp', width: 750, height: 1000, alt: 'Road sign in Cyrillic reading Gornje Nedeljice under a wide blue sky.', caption: 'Entering Gornje Nedeljice, one of the two study villages.' },
  { src: '/media/field/jadar-river-sign.webp', width: 671, height: 503, alt: 'A blue road sign reading Jadar beside the river and fields.', caption: 'The river Jadar, which local agriculture depends on.' },
  { src: '/media/field/dairy-cattle.webp', width: 483, height: 624, alt: 'Dairy cows feeding in a farm barn.', caption: 'Dairy dominated: 11 of the 17 farms were mainly milk producers.' },
  { src: '/media/field/ploughed-fields.webp', width: 706, height: 544, alt: 'Freshly ploughed fields under a dramatic, cloudy spring sky.', caption: 'Arable land in the valley in spring.' },
  { src: '/media/field/wooden-storage.webp', width: 483, height: 644, alt: 'A traditional raised wooden farm storage building in an orchard.', caption: 'Traditional wooden farm storage, Jadar valley.' },
];

export const fieldCover: Photo = {
  src: '/media/field/jadar-valley.webp',
  width: 1600,
  height: 1072,
  alt: 'Wide view over the green Jadar valley and distant hills under a cloudy sky.',
  caption: 'The Jadar valley near Loznica. All photographs in this case study were taken by the author during fieldwork in 2022.',
};

/** Environmental work outside research, as listed in the application CV. */
export const practice = [
  { role: 'Sustainable Projects Manager', org: 'Pride Belgrade', text: 'Sustainable-project coordination and stakeholder engagement.' },
  { role: 'Founder', org: 'Kalas', text: 'A sustainable fashion project.' },
];

// ---------------------------------------------------------------------------
// Software
// ---------------------------------------------------------------------------

export const software = {
  intro:
    'At CarbonLeap, a climate-tech company in Amsterdam, I build software for decarbonization. The work is scientific bookkeeping as much as engineering: I sit with domain experts, learn how they think, and translate complex requirements into reliable software.',
  employer: { role: 'Software Engineer', org: 'CarbonLeap', place: 'Amsterdam', period: 'June 2026 – present' },
  products: [
    {
      name: 'CarbonBank',
      tagline: 'A registry for transport emission reductions',
      plain:
        'When a transport company switches from fossil fuel to a low-carbon alternative, the emissions it avoids can be certified. CarbonBank follows each reduction from the fuel that was bought to the certificate a customer receives. That means calculating it under the applicable rules, having it checked by an independent auditor, and issuing a certificate that has to be exactly right.',
      flow: ['Fuel purchase', 'Mass balance', 'RED II calculation', 'Auditor verification', 'Certificate'],
      work: [
        'Full-stack development',
        'Mass-balance and RED II calculations',
        'Verification workflows for independent auditors',
        'Certificate PDF generation',
        'Role-based access control',
        'SQL migrations and REST APIs',
      ],
      stack: ['TypeScript', 'Node.js / Express', 'React', 'PostgreSQL'],
    },
    {
      name: 'CarbonMatcher',
      tagline: 'An AI-assisted matching engine for low-carbon fuel supply and demand',
      plain:
        'Buyers describe what they need in tenders, PDFs and spreadsheets, and rarely in the same format twice. CarbonMatcher turns those documents into structured demand, matches it against the low-carbon fuel supply that is available, and explains openly where supply falls short and why. I have been designing and building it since its initial architecture.',
      flow: ['Tenders, PDFs, spreadsheets', 'LLM-assisted extraction', 'Structured demand', 'Match against supply', 'Transparent shortfall'],
      work: [
        'Product design and architecture from the start',
        'LLM-assisted extraction of structured demand',
        'Matching demand against available supply',
        'Explaining shortfalls transparently',
        'Product requirements, architecture and database documentation',
      ],
      stack: ['Next.js', 'Supabase', 'Anthropic API'],
    },
  ],
  earlier: [
    {
      role: 'Full-Stack Software Engineer',
      org: 'Miyagami',
      place: 'Amsterdam',
      period: 'Aug 2024 – May 2026',
      summary: 'Real-time systems under load: the same habits of precision, applied to market data.',
      points: [
        'Architected a high-frequency trading engine processing 10,000+ transactions per second',
        'Real-time market data synchronisation over TLS sockets and Server-Sent Events',
        'Event-driven architecture on Google Cloud Pub/Sub',
        'Next.js 15 front end; JWT authentication, Firebase MFA and authorization',
        'A custom local LLM workflow using Ollama',
      ],
      photo: { src: '/media/life/miyagami.webp', width: 1000, height: 724, alt: 'Nevena and a colleague working on laptops at a shared desk.', caption: 'Pairing at Miyagami.' },
    },
    {
      role: 'Freelance Software Developer',
      org: 'Web Space',
      place: 'Amsterdam',
      period: 'Mar 2024 – present',
      summary: 'Client work, with an eye for interfaces that everyone can use.',
      points: [
        'Web applications with React and Next.js',
        'UI/UX and accessible interfaces',
        'A cross-platform mobile application with React Native',
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Education & teaching
// ---------------------------------------------------------------------------

export const education = [
  {
    degree: 'MSc Environment and Resource Management',
    school: 'Vrije Universiteit Amsterdam',
    period: 'September 2021 – July 2022',
    facts: ['60 ECTS', 'Specialisation: Environmental Studies', 'Average grade 7.6 / 10'],
    detail:
      'Thesis: “Patterns and drivers of agricultural change and their socio-environmental impacts in the region of Loznica, Western Serbia”. Supervised by Prof. dr. ir. Peter H. Verburg and Dr. Julian Helfenstein.',
    courses: ['Research Design', 'Methods of Environment and Resource Management', 'Causes and Consequences of Environmental Change', 'Environmental Policy', 'Environmental Economics'],
    photo: { src: '/media/life/vu-graduation.webp', width: 570, height: 800, alt: 'Nevena holding her diploma outside the Vrije Universiteit Amsterdam main building.', caption: 'Graduation day at VU Amsterdam.' },
  },
  {
    degree: 'BSc Biology, Ecology module',
    school: 'University of Belgrade, Faculty of Biology',
    period: 'October 2016 – July 2020',
    facts: ['240 ECTS', 'Average grade 9.36 / 10'],
    detail:
      'Thesis: “Diatoms on the highly mucous skin of green frogs (*Pelophylax esculentus* complex) in Serbia” (2019). Supervised by Dr. Jelena Krizmanić.',
    courses: ['Algology and algology practicum', 'Morphology and systematics of invertebrates', 'Hydroecology', 'Fundamentals of Ecology', 'Population Ecology of Plants', 'Biostatistics', 'Field work in ecology', 'Environmental Protection'],
    photo: { src: '/media/life/belgrade-diploma.webp', width: 900, height: 879, alt: 'Nevena balancing a University of Belgrade diploma tube on her head and smiling.', caption: 'University of Belgrade, diploma secured (and balanced).' },
  },
  {
    degree: 'AI Software Engineering Bootcamp',
    school: 'Le Wagon, Amsterdam',
    period: 'January – March 2024',
    facts: ['9 weeks, full-time'],
    detail: 'Full-stack web development and databases, finishing with a team project that integrated an AI API.',
    courses: [],
  },
];

export const teaching = [
  {
    role: 'Biology Teacher',
    org: 'XIV Belgrade Grammar School',
    period: 'Feb – Aug 2021',
    text: 'Taught biology and communicated complex scientific concepts to secondary-school students, with an engaging and practical approach to science education.',
  },
  {
    role: 'Programming Teacher',
    org: 'Le Wagon · Amsterdam, Barcelona, King’s College London',
    period: 'Mar 2024 – present',
    text: 'Teach programming, databases and web development to adult career changers, including object-oriented programming, Ruby on Rails and MVC architecture. Promoted from teaching assistant to teacher within four months.',
  },
];

// ---------------------------------------------------------------------------
// Skills: each one tied to where it was actually used
// ---------------------------------------------------------------------------

export const skills = [
  {
    group: 'Ecology & environmental research',
    items: [
      { name: 'Freshwater biological monitoring', where: 'SEPA' },
      { name: 'Benthic macroinvertebrate analysis', where: 'SEPA' },
      { name: 'Phytoplankton and diatom analysis', where: 'SEPA · diatom research' },
      { name: 'Microscopy (incl. DIC)', where: 'Diatom research' },
      { name: 'Ecological fieldwork', where: 'Deliblato Sands · Loznica' },
      { name: 'Stakeholder interviews', where: 'MSc thesis' },
      { name: 'Environmental research', where: 'BSc · MSc' },
    ],
  },
  {
    group: 'Data & analysis',
    items: [
      { name: 'R / RStudio', where: 'MSc thesis statistics' },
      { name: 'Python', where: 'Scripts & data pipelines' },
      { name: 'Excel', where: 'Descriptive statistics' },
      { name: 'Quantitative & qualitative analysis', where: 'MSc thesis' },
      { name: 'Data visualisation', where: 'Research & dashboards' },
    ],
  },
  {
    group: 'Software engineering',
    items: [
      { name: 'TypeScript & JavaScript', where: 'CarbonLeap · Miyagami' },
      { name: 'React & Next.js', where: 'CarbonLeap · Miyagami · Web Space' },
      { name: 'Node.js', where: 'CarbonBank' },
      { name: 'PostgreSQL & SQL', where: 'CarbonBank' },
      { name: 'Supabase', where: 'CarbonMatcher' },
      { name: 'Python', where: 'Scripts & data pipelines' },
      { name: 'Git & GitHub', where: 'Everywhere' },
      { name: 'AI / LLM integrations', where: 'CarbonMatcher · Miyagami' },
    ],
  },
];

export const languages = [
  { name: 'Serbian', level: 'Native' },
  { name: 'English', level: 'Fluent (Cambridge C1 Advanced)' },
  { name: 'Spanish', level: 'B2' },
  { name: 'Dutch', level: 'A2, learning' },
  { name: 'French', level: 'Learning' },
];

// ---------------------------------------------------------------------------
// About: the condensed "Neve's Story"
// ---------------------------------------------------------------------------

export const about = {
  title: 'The longer story',
  lead:
    'This site used to be called “Neve’s Story”. It still is, just with figure captions now. Neve is short for Nevena; it also means “snow” in Italian, which suits someone who grew up skiing for months on Kopaonik.',
  chapters: [
    {
      title: 'Belgrade, and the science of life',
      text: 'I chose biology because it is the science of life: it decides what is alive, what isn’t, and what is stuck in between (viruses; save that one for the quiz). I chose ecology because the Earth is borrowed from future generations, and we should hand it back in good condition.',
    },
    {
      title: 'Lab benches and classrooms',
      text: 'After my bachelor’s I worked in freshwater monitoring at the Serbian Environmental Protection Agency, then taught biology at a Belgrade grammar school. I loved being part of someone’s growth, and learned that the best lessons often happen in the breaks between classes.',
    },
    {
      title: 'Two suitcases to Amsterdam',
      text: 'In 2021 I moved to Amsterdam for an MSc at VU, because ecology on its own wasn’t enough: managing nature means understanding people, economics and policy too. For my thesis I went back to Western Serbia and knocked on farmers’ doors.',
    },
    {
      title: 'Twenty kilos of rice a day',
      text: 'After graduating, I started washing dishes at a sushi restaurant in Amsterdam and worked my way up to manager. For two years that meant 20 kg of rice a day. It was excellent training in operations, teamwork and staying calm under pressure.',
    },
    {
      title: 'Nine weeks of code',
      text: 'In 2024 I did a nine-week software engineering bootcamp at Le Wagon, then stayed on to teach it in Amsterdam, Barcelona and at King’s College London, and I still teach at Le Wagon today. Alongside that came two years building real-time systems at Miyagami.',
    },
    {
      title: 'Full circle',
      text: 'In 2026 I joined CarbonLeap, where the biologist, the environmental manager and the engineer finally share a desk. My favourite part is still the teaching part: understanding how experts think, and turning it into tools they enjoy using.',
    },
  ],
  offClock: [
    'Ten years of running, including half marathons in Rome and Barcelona. Once, 212 km from The Hague to Brussels over three days, to draw attention to the situation in Serbia.',
    'Zoran, a 6.5 kg rescue dog from Serbia, available as an office therapy dog on request.',
  ],
  photos: {
    cafe: { src: '/media/life/cafe.webp', width: 738, height: 900, alt: 'Nevena smiling in a yellow jacket at a café table, a tall coffee in front of her.', caption: 'Fieldwork of a different kind: coffee.' },
    demo: { src: '/media/life/bootcamp-demo.webp', width: 1000, height: 776, alt: 'Nevena presenting a team project on stage in front of a large projected web app.', caption: 'Demo day at Le Wagon: presenting our team project.' },
    rome: { src: '/media/life/rome-half.webp', width: 758, height: 792, alt: 'Nevena with a medal after the Rome Half Marathon, the Colosseum behind her.', caption: 'Rome Half Marathon, with a medal and the Colosseum.' },
    barcelona: { src: '/media/life/barcelona-run.webp', width: 843, height: 900, alt: 'Nevena from behind in a yellow race poncho in a Barcelona square.', caption: 'Half-marathon morning, Barcelona.' },
    zoran: { src: '/media/life/zoran.webp', width: 596, height: 700, alt: 'Zoran, a small ginger-and-white rescue dog, sitting attentively in a kitchen.', caption: 'Zoran, Head of Morale.' },
  },
};

export const contact = {
  title: 'Let’s talk',
  text: 'Whether it’s about freshwater ecology, environmental data, or software that has to be exactly right, I’d love to hear from you.',
};
