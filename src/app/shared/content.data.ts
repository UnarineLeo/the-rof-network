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
  { slug: 'nungu-diamonds', client: 'Nungu Diamonds', title: 'Digital Brand Transformation & Marketing Strategy', year: '2025—2026', type: 'Brand strategy', className: 'nungu', image: 'assets/img/NUNGU DIAMONDS RINGS_-22.webp', imagePosition: 'center', summary: 'A complete digital brand refresh that elevated luxury positioning across the website, email, social media, campaign content and customer communications.', impact: 'A connected digital presence designed to express a stronger and more consistent luxury position.' },
  { slug: 'luto-rsa', client: 'Luto RSA', title: 'Lifestyle Campaign Production & E-commerce Content Creation', year: '2024—2025', type: 'Creative production', className: 'luto', image: 'assets/img/11LUTO.webp', imagePosition: 'center', summary: 'Lifestyle campaign and e-commerce content production created to launch multiple fashion brands across web, social and digital marketing.', impact: 'A versatile campaign and commerce content library supporting multiple brands across digital channels.' },
  { slug: 'castle-double-malt', client: 'Castle Double Malt', title: 'Social Content Production & Event Campaign Coverage', year: '2025', type: 'Campaign', className: 'castle', image: 'assets/img/Castle.webp', imagePosition: 'center', summary: 'Social-first photography and video coverage for influencer campaigns and live activations, delivered within fast turnaround windows.', impact: 'Fast, campaign-ready photography and video that extended live moments into social content.' },
  { slug: 'culture-club', client: 'Culture Club Magazine', title: 'Editorial Cover Photography & Commercial Campaign Production', year: '2025', type: 'Editorial', className: 'culture', image: 'assets/img/bts_-12.webp', imagePosition: 'center 35%', summary: 'Inaugural cover and editorial photography that established the publication’s visual identity while supporting campaigns for Puma and Nike.', impact: 'A defined editorial identity for the publication and commercial campaign work for its partners.' },
  { slug: 'sedza-zwau', client: 'Sedza Zwau', title: 'Contemporary African Art Platform', year: '2025—Present', type: 'Culture', className: 'sedza', image: 'assets/img/bts_-16.webp', imagePosition: 'center 34%', summary: 'A multidisciplinary platform rooted in Venda philosophy, bringing photography, film, language and digital storytelling into one cultural project.', impact: 'A connected cultural platform bringing multiple creative disciplines into one evolving body of work.' },
  { slug: 'omo', client: 'OMO', title: 'Brand Activation Content Production & Experiential Campaign Coverage', year: '2026', type: 'Campaign', className: 'omo', image: 'assets/img/OMO DAY 1 - STORIES_-4.webp', imagePosition: 'center', summary: 'Premium photography and video production for a live activation, extending the campaign through social-first storytelling and fast-turnaround delivery.', impact: 'Premium activation content designed to extend the live experience through social storytelling.' },
  { slug: 'amante', client: 'Amante', title: 'Building a Brand from the Ground Up', year: '2025', type: 'Brand strategy', className: 'amante', image: 'assets/img/AMANTE COLLECTION_-195.webp', imagePosition: 'center', summary: 'Foundational brand strategy and identity development that gave a new lifestyle brand a clear position, message and platform for future growth.', impact: 'A clear strategic and identity foundation from which the brand can grow.' },
  { slug: 'k-keed', client: 'K.Keed', title: 'Visual Identity & Album Artwork for Bite the Bullet', year: '2025', type: 'Creative production', className: 'kkeed', image: 'assets/img/GALXBOY_SUNCITY_DAY1-7.webp', imagePosition: 'center', summary: 'Photography-led album artwork that became the visual identity for a commercial music release across streaming, press and promotional channels.', impact: 'A cohesive visual identity carried across the release’s streaming, press and promotional touchpoints.' },
];

export interface CaseStudyDetails {
  challenge: string;
  insight: string;
  execution: string;
}

export const CASE_STUDY_DETAILS: Readonly<Record<string, CaseStudyDetails>> = {
  'nungu-diamonds': {
    challenge: 'Nungu Diamonds needed a complete digital refresh that could elevate its luxury position consistently across every customer-facing channel.',
    insight: 'The website, email, social media, campaign content and customer communications needed to feel like one considered brand experience.',
    execution: 'We connected brand and marketing strategy with campaign content and customer communications to create a more cohesive digital presence.',
  },
  'luto-rsa': {
    challenge: 'Luto RSA needed lifestyle campaign and e-commerce content capable of launching multiple fashion brands across several digital channels.',
    insight: 'The work had to balance a distinctive campaign point of view with the clarity and consistency required by e-commerce.',
    execution: 'We developed campaign and product content for coordinated use across web, social media and digital marketing.',
  },
  'castle-double-malt': {
    challenge: 'Influencer campaigns and live activations required responsive photography and video within fast turnaround windows.',
    insight: 'Event content needs to feel immediate while remaining useful as social-first campaign material.',
    execution: 'We produced photography and video coverage shaped for rapid delivery across social channels.',
  },
  'culture-club': {
    challenge: 'An inaugural publication needed cover and editorial photography strong enough to establish its visual identity from the first issue.',
    insight: 'The editorial point of view also needed to support credible commercial work for brand partners.',
    execution: 'We created inaugural cover and editorial photography alongside commercial campaign production for Puma and Nike.',
  },
  'sedza-zwau': {
    challenge: 'Venda philosophy and contemporary African expression needed a multidisciplinary platform capable of holding culture with depth and context.',
    insight: 'Photography, film, language and digital storytelling could become more powerful when treated as one connected cultural project.',
    execution: 'We brought those disciplines together in an evolving platform rooted in Venda philosophy.',
  },
  omo: {
    challenge: 'A live activation needed premium photography and video delivered quickly enough to continue the campaign online.',
    insight: 'Social-first storytelling can extend the value and reach of an experiential campaign beyond the event itself.',
    execution: 'We produced fast-turnaround photography and video shaped specifically for continued social use.',
  },
  amante: {
    challenge: 'A new lifestyle brand needed a clear position, message and identity before it could build momentum.',
    insight: 'A strong identity begins with a strategic foundation that gives future creative decisions a consistent direction.',
    execution: 'We developed the foundational brand strategy and identity as a platform for future growth.',
  },
  'k-keed': {
    challenge: 'Bite the Bullet needed album artwork capable of becoming the recognisable visual identity for a commercial music release.',
    insight: 'Photography could create a coherent visual world that carried consistently from streaming platforms to press and promotion.',
    execution: 'We developed photography-led artwork and a connected visual identity for every major release channel.',
  },
};

export const SERVICES = [
  { no: '01', title: 'Brand Strategy', copy: 'Research and strategic clarity that establish how a brand is positioned, what it offers and who it serves.', deliverables: ['Brand audits', 'Brand positioning', 'Value proposition', 'Go-to-market strategy'] },
  { no: '02', title: 'Creative Direction', copy: 'Intentional concepts and visual direction that turn business and brand strategy into audience connection.', deliverables: ['Campaign development', 'Art direction', 'Editorial direction', 'Production oversight'] },
  { no: '03', title: 'Creative Production', copy: 'Ideas carried from concept through delivery across photography, film, campaigns and digital content.', deliverables: ['Photography', 'Film production', 'Campaign production', 'Brand assets'] },
  { no: '04', title: 'Growth Marketing', copy: 'Connected campaign and marketing systems designed to create measurable brand momentum.', deliverables: ['Campaign planning', 'Digital marketing', 'Customer journeys', 'Marketing analytics'] },
  { no: '05', title: 'Research & Insight', copy: 'Human behaviour, market context and cultural observation translated into useful creative direction.', deliverables: ['Consumer research', 'Competitor analysis', 'Journey mapping', 'Cultural observation'] },
] as const;

export const GROWTH_STEPS = [
  { no: '01', word: 'Understand', title: 'Listen before offering solutions', copy: 'We immerse ourselves in the business through stakeholder conversations, brand audits, market research, consumer insights, competitor analysis and cultural observation.' },
  { no: '02', word: 'Define', title: 'Turn research into clarity', copy: 'We define the brand positioning, customer personas, value proposition, messaging, creative direction and success metrics that guide the work.' },
  { no: '03', word: 'Imagine', title: 'Turn strategy into creativity', copy: 'We develop intentional concepts that solve business problems while creating emotional connections with audiences.' },
  { no: '04', word: 'Build', title: 'Protect the strategy in execution', copy: 'Working with the right specialists, we oversee production from concept through delivery across photography, film, campaigns, digital and brand assets.' },
  { no: '05', word: 'Measure', title: 'Evaluate real-world impact', copy: 'After launch, we use qualitative feedback and measurable data to understand what worked and make future campaigns more effective.' },
] as const;
