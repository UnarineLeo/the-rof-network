export interface Project {
  slug: string;
  client: string;
  title: string;
  year: string;
  type: string;
  className: string;
  image: string;
  imagePosition: string;
  summary: string;
  impact: string;
}

export const PROJECTS: readonly Project[] = [
  { slug: 'nungu-diamonds', client: 'Nungu Diamonds', title: 'Digital brand transformation', year: '2025—26', type: 'Brand strategy', className: 'nungu', image: 'assets/img/NUNGU DIAMONDS RINGS_-22.webp', imagePosition: 'center', summary: 'A premium digital refresh connecting positioning, campaign direction, customer data and collection launches.', impact: 'A more cohesive luxury presence, stronger customer perception and a scalable marketing system.' },
  { slug: 'luto-rsa', client: 'Luto RSA', title: 'Lifestyle & e-commerce launch', year: '2025—26', type: 'Creative production', className: 'luto', image: 'assets/img/11LUTO.webp', imagePosition: 'center', summary: 'A botanical-garden campaign and high-volume e-commerce production built for a multi-brand marketplace.', impact: 'A hero film, ten social reels and more than 500 e-commerce images delivered across two productions.' },
  { slug: 'castle-double-malt', client: 'Castle Double Malt', title: 'Culture in real time', year: '2025', type: 'Campaign', className: 'castle', image: 'assets/img/Castle.webp', imagePosition: 'center', summary: 'Fast-turnaround event photography and social-first film across a year of national brand activations.', impact: 'Consistent, campaign-ready storytelling delivered to strict FMCG brand standards.' },
  { slug: 'culture-club', client: 'Culture Club', title: 'An inaugural point of view', year: '2025', type: 'Editorial', className: 'culture', image: 'assets/img/bts_-12.webp', imagePosition: 'center 35%', summary: 'Cover stories and commercial editorials translating each issue into a distinct visual world.', impact: 'Multiple launch covers and partner campaigns for Puma and Nike.' },
  { slug: 'sedza-zwau', client: 'Sedza Zwau', title: 'A living African art platform', year: '2025—Now', type: 'Culture', className: 'sedza', image: 'assets/img/bts_-16.webp', imagePosition: 'center 34%', summary: 'Venda philosophy reimagined through photography, film, language and a connected digital narrative.', impact: 'An original cultural property built to scale into exhibitions, publishing and international collaboration.' },
  { slug: 'omo', client: 'OMO', title: 'The activation, extended', year: '2026', type: 'Campaign', className: 'omo', image: 'assets/img/OMO DAY 1 - STORIES_-4.webp', imagePosition: 'center', summary: 'Live brand activation coverage shaped into a versatile library of photography and social-first video.', impact: 'Authentic event moments extended into ongoing digital campaign value.' },
  { slug: 'amante', client: 'Amante', title: 'Built from the ground up', year: '2025', type: 'Brand strategy', className: 'amante', image: 'assets/img/AMANTE COLLECTION_-195.webp', imagePosition: 'center', summary: 'A strategic foundation defining the brand position, audience, voice and future creative direction.', impact: 'A clear, consistent framework designed to scale with the business.' },
  { slug: 'k-keed', client: 'K.Keed', title: 'Bite the Bullet', year: '2025', type: 'Creative production', className: 'kkeed', image: 'assets/img/GALXBOY_SUNCITY_DAY1-7.webp', imagePosition: 'center', summary: 'Photography and art direction translating a new body of music into a recognisable visual identity.', impact: 'A cohesive album world across streaming, press and digital promotion.' },
  { slug: 'milly-eyewear', client: 'Milly Eyewear', title: 'A sharper point of view', year: '2026', type: 'Brand strategy', className: 'milly', image: 'assets/img/22AMANTE.webp', imagePosition: 'center', summary: 'Brand refinement, premium campaign imagery and a connected product launch strategy.', impact: 'Stronger product storytelling and a scalable visual system for future collection launches.' },
];

export interface CaseStudyDetails {
  challenge: string;
  insight: string;
  execution: string;
}

export const CASE_STUDY_DETAILS: Readonly<Record<string, CaseStudyDetails>> = {
  'nungu-diamonds': {
    challenge: 'Nungu needed its digital presence to carry the same sense of care, rarity and confidence as the jewellery itself, while creating a stronger foundation for future launches.',
    insight: 'Luxury is built through consistency. Positioning, campaign imagery and the customer journey needed to feel like parts of one considered experience rather than separate marketing outputs.',
    execution: 'We connected brand positioning, campaign direction, customer data and collection launches into a premium digital system designed to evolve with the business.',
  },
  'luto-rsa': {
    challenge: 'A new lifestyle offer needed a distinctive launch world and a deep bank of commerce-ready content capable of serving multiple products and placements.',
    insight: 'The campaign had to make the brand desirable without losing the clarity and consistency required by a high-volume marketplace.',
    execution: 'Across two productions, we paired a botanical-garden hero campaign with an efficient e-commerce workflow, delivering film, social edits and a substantial product-image library.',
  },
  'castle-double-malt': {
    challenge: 'A year of live activations demanded fast, reliable coverage that could capture spontaneous cultural moments and still meet rigorous brand standards.',
    insight: 'The most useful event content feels immediate in the moment but remains structured enough to travel across a wider campaign.',
    execution: 'We built a repeatable photography and social-first film approach around the activation calendar, balancing documentary energy with consistent brand craft.',
  },
  'culture-club': {
    challenge: 'A new editorial platform needed a recognisable point of view strong enough to launch the publication and flexible enough to hold different cultural stories.',
    insight: 'An inaugural issue is more than a collection of features—it is the clearest statement of what a publication notices, values and makes visible.',
    execution: 'We translated each story into its own visual world through cover photography, editorial direction and commercial narratives for launch partners.',
  },
  'sedza-zwau': {
    challenge: 'Venda philosophy and contemporary African expression needed a platform that could preserve nuance while opening the work to wider audiences and formats.',
    insight: 'Culture becomes meaningful when it is treated as living knowledge, not surface-level reference. Language, image and context had to move together.',
    execution: 'We developed a connected narrative across photography, film, language and digital publishing, creating the foundation for exhibitions and future collaborations.',
  },
  omo: {
    challenge: 'A live rugby activation created valuable moments at speed, but the content needed to remain useful well beyond the event itself.',
    insight: 'Strong activation coverage does two jobs: it documents genuine participation and creates modular campaign assets for the weeks that follow.',
    execution: 'We combined responsive event photography with social-first video, shaping the live experience into a versatile and reusable content library.',
  },
  amante: {
    challenge: 'An emerging jewellery brand needed clarity around who it was, who it served and how it should show up before scaling its communications.',
    insight: 'A visual identity becomes more valuable when every aesthetic decision can be traced back to a clear position and audience promise.',
    execution: 'We established the strategic foundation, voice and creative direction, then translated that thinking into a premium and repeatable campaign language.',
  },
  'k-keed': {
    challenge: 'A new body of music needed a visual identity that felt specific to the artist and remained coherent across release artwork, press and promotion.',
    insight: 'Album imagery works hardest when it builds a recognisable world around the music rather than simply illustrating a single track.',
    execution: 'Photography and art direction turned the themes of Bite the Bullet into a connected visual system for streaming, editorial and digital rollout.',
  },
  'milly-eyewear': {
    challenge: 'The brand needed to sharpen its premium position and introduce product with a visual system capable of supporting future collections.',
    insight: 'Eyewear is both product and point of view. The launch needed to show material detail while making the attitude of the wearer unmistakable.',
    execution: 'We combined brand refinement, campaign imagery and launch planning into a scalable product-storytelling framework.',
  },
};

export const SERVICES = [
  { no: '01', title: 'Brand Strategy', copy: 'Positioning, audience definition and a sharp strategic foundation that gives every creative decision a reason.', deliverables: ['Brand audits', 'Positioning', 'Messaging systems', 'Go-to-market'] },
  { no: '02', title: 'Creative Direction', copy: 'A distinctive visual and verbal world, carried from the first concept through production and delivery.', deliverables: ['Campaign concepts', 'Art direction', 'Editorial direction', 'Production oversight'] },
  { no: '03', title: 'Creative Production', copy: 'High-craft visual production built to work across every place the audience meets the brand.', deliverables: ['Content production', 'Editorial photography', 'Brand films & TVC', 'Campaign rollouts'] },
  { no: '04', title: 'Growth Marketing', copy: 'Connected marketing systems that turn attention into measurable movement and build momentum over time.', deliverables: ['Campaign planning', 'Content systems', 'Customer journeys', 'Analytics'] },
  { no: '05', title: 'Cultural Intelligence', copy: 'Research-led insight that helps brands participate in culture with relevance, care and a point of view.', deliverables: ['Consumer research', 'Trend mapping', 'Cultural strategy', 'Creative insight'] },
] as const;

export const GROWTH_STEPS = [
  { no: '01', word: 'Understand', title: 'Listen before offering solutions', copy: 'Stakeholder conversations, audits, market research and cultural observation reveal the real problem.' },
  { no: '02', word: 'Define', title: 'Turn research into clarity', copy: 'We define the position, audience, proposition, message and measures that will guide the work.' },
  { no: '03', word: 'Imagine', title: 'Make strategy felt', copy: 'We develop intentional creative concepts that solve the business problem and connect emotionally.' },
  { no: '04', word: 'Build', title: 'Protect the idea in execution', copy: 'The right specialists bring the work to life across campaigns, film, digital and brand experiences.' },
  { no: '05', word: 'Measure', title: 'Learn from the real world', copy: 'We combine audience feedback and performance data to sharpen the next creative move.' },
] as const;
