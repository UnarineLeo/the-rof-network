export interface Project {
  slug: string;
  client: string;
  title: string;
  year: string;
  type: string;
  industry: string;
  role: string;
  className: string;
  image: string;
  imagePosition: string;
  gallery?: readonly string[];
  summary: string;
  impact: string;
}

export const PROJECTS: readonly Project[] = [
  { slug: 'sedza-zwau', client: 'Sedza Zwau', title: 'Contemporary African Art Platform', year: '2025—Present', type: 'Culture', industry: 'Art, photography & culture', role: 'Founder, creative director, visual artist & brand strategist', className: 'sedza', image: 'assets/img/sedzazwau001.jpg', imagePosition: 'center 44%', gallery: ['assets/img/sedzazwau002.jpg', 'assets/img/sedzazwau003.jpg'], summary: 'A multidisciplinary platform rooted in Venda philosophy, bringing photography, film, language and digital storytelling into one cultural project.', impact: 'An original cultural platform and intellectual property built to grow across exhibitions, publishing, print, film and digital media.' },
  { slug: 'milly-eyewear', client: 'Milly Eyewear', title: 'Brand Refinement & Product Launch Strategy', year: '2026', type: 'Brand strategy', industry: 'Fashion, eyewear & consumer brand', role: 'Creative director, brand strategist & marketing consultant', className: 'milly', image: 'assets/img/milly002.jpg', imagePosition: 'center 68%', gallery: ['assets/img/milly001.jpg', 'assets/img/milly004.jpg'], summary: 'A strategy-led campaign and visual refinement created to elevate new eyewear collections, strengthen product storytelling and build a more consistent premium brand experience.', impact: 'Milly gained a stronger, more recognisable market presence and a scalable visual system designed to support future collection launches.' },
  { slug: 'castle-double-malt', client: 'Castle Double Malt', title: 'Social Content Production & Event Campaign Coverage', year: '2025', type: 'Campaign', industry: 'FMCG & beverage', role: 'Creative lead, photographer & videographer', className: 'castle', image: 'assets/img/Castle.webp', imagePosition: 'center', summary: 'Social-first photography and video coverage for influencer campaigns and live activations, delivered within fast turnaround windows.', impact: 'Consistent, campaign-ready content extended live activations into digital stories while building trust through reliable delivery.' },
  { slug: 'omo', client: 'OMO', title: 'Brand Activation Content Production & Experiential Campaign Coverage', year: '2026', type: 'Campaign', industry: 'FMCG & consumer goods', role: 'Creative director, lead photographer & videographer', className: 'omo', image: 'assets/img/OMO DAY 1 - STORIES_-4.webp', imagePosition: 'center', summary: 'Premium photography and video production for a live activation, extending the campaign through social-first storytelling and fast-turnaround delivery.', impact: 'A versatile, digital-first asset library extended the activation beyond the event and strengthened authentic consumer storytelling.' },
  { slug: 'culture-club', client: 'Culture Club Magazine', title: 'Editorial Cover Photography & Commercial Campaign Production', year: '2025', type: 'Editorial', industry: 'Editorial, fashion & lifestyle', role: 'Lead photographer & editorial photographer', className: 'culture', image: 'assets/img/CultureClub002.webp', imagePosition: 'center 42%', gallery: ['assets/img/CultureClub001.webp', 'assets/img/CultureClub003.webp'], summary: 'Inaugural cover and editorial photography that established the publication’s visual identity while supporting campaigns for Puma and Nike.', impact: 'The work helped establish the magazine’s launch identity and supported commercial partnerships with globally recognised brands.' },
  { slug: 'amante', client: 'Amante', title: 'Building a Brand from the Ground Up', year: '2025', type: 'Brand strategy', industry: 'Consumer brand & lifestyle', role: 'Brand strategist, creative director & marketing consultant', className: 'amante', image: 'assets/img/AMANTE COLLECTION_-195.webp', imagePosition: 'center', gallery: ['assets/img/22AMANTE.webp'], summary: 'Foundational brand strategy and identity development that gave a new lifestyle brand a clear position, message and platform for future growth.', impact: 'A strategy-led foundation reduced ambiguity around positioning and gave every future brand and marketing decision a clear direction.' },
  { slug: 'nungu-diamonds', client: 'Nungu Diamonds', title: 'Digital Brand Transformation & Marketing Strategy', year: '2025—2026', type: 'Brand strategy', industry: 'Luxury jewellery', role: 'Creative lead, marketing lead & brand strategist', className: 'nungu', image: 'assets/img/NUNGU DIAMONDS RINGS_-22.webp', imagePosition: 'center', summary: 'A complete digital brand refresh that elevated luxury positioning across the website, email, social media, campaign content and customer communications.', impact: 'Nungu gained a more premium, cohesive digital identity and a scalable, data-informed marketing system for future collection launches.' },
  { slug: 'luto-rsa', client: 'Luto RSA', title: 'Lifestyle Campaign Production & E-commerce Content Creation', year: '2025—2026', type: 'Creative production', industry: 'Fashion & lifestyle retail', role: 'Creative director, photographer & production lead', className: 'luto', image: 'assets/img/11LUTO.webp', imagePosition: 'center', summary: 'Lifestyle campaign and e-commerce content production created to launch multiple fashion brands across web, social and digital marketing.', impact: 'A unified campaign launched multiple brands and built a scalable visual library for awareness, e-commerce and ongoing marketing.' },
  { slug: 'k-keed', client: 'K.Keed', title: 'Visual Identity & Album Artwork for Bite the Bullet', year: '2025', type: 'Creative production', industry: 'Music & entertainment', role: 'Creative director, photographer & visual artist', className: 'kkeed', image: 'assets/img/kkeed002.webp', imagePosition: 'center 35%', gallery: ['assets/img/kkeed001.webp', 'assets/img/kkeed004.webp'], summary: 'Photography-led album artwork that became the visual identity for a commercial music release across streaming, press and promotional channels.', impact: 'A distinctive visual identity gave the release one recognisable presence across streaming, press and promotional touchpoints.' },
];

export interface CaseStudyDetails {
  brief: string;
  challenge: string;
  goals: readonly string[];
  snapshot: readonly { label: string; value: string }[];
  approach: string;
  approachDetail: string;
  solution: string;
  solutionDetail: string;
  deliverables: readonly string[];
  outcome: string;
  results: readonly string[];
  metrics?: readonly { value: string; label: string }[];
}

export const CASE_STUDY_DETAILS: Readonly<Record<string, CaseStudyDetails>> = {
  
  'sedza-zwau': {
    brief: 'Transform a personal photographic exploration of identity and growth into a contemporary African art platform with its own narrative, visual language and digital ecosystem.',
    challenge: 'The work needed to communicate complex philosophical ideas to local and international audiences across exhibitions, publishing, film and social media while remaining authentically rooted in Venda thought.',
    goals: ['Reframe Venda philosophy for contemporary audiences', 'Build one connected multidisciplinary identity', 'Create a platform capable of cultural and commercial growth'],
    snapshot: [{ label: 'Status', value: 'Ongoing since 2025' }, { label: 'Mediums', value: 'Photography, film, language and sound' }, { label: 'Foundation', value: 'Venda philosophy' }],
    approach: 'Research into Venda language, philosophy and storytelling defined the project’s purpose, audience and long-term architecture before the images were made. Each artwork, essay, film and soundtrack was then planned as part of a larger narrative.',
    approachDetail: 'Traditional proverbs were treated as living frameworks for exploring identity, healing, growth and introspection rather than as cultural artefacts to be documented. A phased content strategy created different points of entry, allowing an audience to encounter the idea through an image, a film, a written reflection or an educational deconstruction.',
    solution: 'We built Sedza Zwau as a connected system of fine-art photography, cinematic trailers, essays, educational films, music direction and a phased digital rollout designed to deepen engagement with every artwork.',
    solutionDetail: 'Soundtracks and sound design reinforce the emotional register of each visual chapter, while supporting texts give the philosophical context room to breathe. The identity and release architecture were designed to expand naturally into exhibitions, publications, print sales and international collaborations.',
    deliverables: ['Brand and creative strategy', 'Fine-art photography', 'Cultural research and narrative development', 'Film and trailer production', 'Essays and educational content', 'Digital rollout and exhibition planning'],
    outcome: 'Sedza Zwau has developed beyond a photographic series into a living cultural platform. Its value lies in both the individual artworks and the repeatable ecosystem around them—an original body of intellectual property with long-term cultural and commercial possibility.',
    results: ['A distinctive visual identity rooted in African storytelling', 'A repeatable release system for interconnected campaigns', 'A growing audience across digital platforms', 'A platform positioned for exhibitions, publications, print sales and collaborations'],
  },
  'castle-double-malt': {
    brief: 'Create premium, social-ready photography and video for Castle Double Malt’s influencer campaigns and live activations throughout 2025.',
    challenge: 'The work had to capture the immediacy of live events, adhere closely to a national brand’s creative standards and reach marketing teams within tight turnaround windows.',
    goals: ['Capture authentic branded experiences', 'Maintain consistency across every activation', 'Deliver social-first assets quickly'],
    snapshot: [{ label: 'Campaigns', value: 'Multiple 2025 activations' }, { label: 'Content', value: 'Photography and social video' }, { label: 'Channels', value: 'Instagram, Facebook and digital' }],
    approach: 'We translated detailed campaign briefs into a repeatable visual approach focused on genuine interactions, influencer moments and branded experiences, balancing live energy with a polished campaign finish.',
    approachDetail: 'Because the content needed to move quickly, the production approach was built around decisive capture and a clear understanding of the brand rules before arriving on site. This allowed the team to respond to unscripted moments without losing the premium, energetic tone expected of Castle Double Malt.',
    solution: 'Across multiple activations, we produced event photography, video, influencer content and promotional assets, then edited and colour graded every deliverable to align with the Castle Double Malt identity.',
    solutionDetail: 'Coverage moved between atmosphere, product presence, influencer interaction and attendee experience so the final library could support both real-time posts and longer campaign recaps. Selected activations also received useful additional assets beyond the original scope.',
    deliverables: ['Event photography and videography', 'Influencer campaign coverage', 'Social-first video', 'Promotional content', 'Colour grading and post-production', 'Fast-turnaround asset delivery'],
    outcome: 'Across the year, the work created continuity between separate live moments and the brand’s wider social story. Consistency, responsiveness and reliable delivery built client trust while giving campaign teams a richer library for every activation.',
    results: ['Consistent delivery across several campaigns', 'Every activation met the required brand guidelines', 'All content was delivered on time', 'Selected campaigns received additional assets beyond the original scope'],
  },
  'milly-eyewear': {
    brief: 'Refine Milly Eyewear’s brand presence and create a premium campaign system capable of introducing new collections consistently across its digital customer experience.',
    challenge: 'The products reflected the quality and ambition of the business, but the brand needed stronger product storytelling, a more refined visual identity and a cohesive marketing approach that would resonate with its target audience and support long-term growth.',
    goals: ['Elevate the presentation of new collections', 'Build a more consistent premium brand experience', 'Create reusable content for future digital marketing'],
    snapshot: [{ label: 'Engagement', value: 'Brand refinement and product launch' }, { label: 'Content', value: 'Lifestyle and product photography' }, { label: 'Channels', value: 'Website, social and digital campaigns' }],
    approach: 'We began with the brand’s vision, target audience and commercial objectives, then researched the fashion and eyewear category to understand competitor positioning, campaign conventions and emerging consumer trends.',
    approachDetail: 'Instead of treating the work as a standalone photoshoot, we approached it as a wider brand-building exercise. Every decision—from the campaign mood to product framing—needed to reinforce Milly’s intended position and create a visual foundation that could remain useful beyond one collection.',
    solution: 'Working closely with the client, we developed the creative direction for the new product campaign and refined the wider visual language around the collection. Premium lifestyle and product photography brought craftsmanship and personality into one coherent story.',
    solutionDetail: 'The campaign system was adapted into assets for the website, social media and digital marketing. Consistent styling, image treatment and product communication gave the brand a recognisable presentation while supporting the practical requirements of a multi-channel launch.',
    deliverables: ['Brand and competitor research', 'Campaign creative direction', 'Lifestyle photography', 'Product photography', 'Digital and social campaign assets', 'Product-launch content system'],
    outcome: 'The project gave Milly Eyewear a more refined, premium expression and a clearer way to introduce new products. The final library can be repurposed across customer touchpoints, allowing the value of the campaign to continue after the initial collection launch.',
    results: ['A cohesive campaign for the new collection', 'Premium photography for website and digital platforms', 'A stronger visual identity aligned with long-term ambitions', 'Reusable marketing assets across multiple channels', 'More consistent product and brand storytelling'],
  },
  'culture-club': {
    brief: 'Translate Culture Club Magazine’s first editorial stories into compelling cover imagery while producing commercial photography for brand collaborations.',
    challenge: 'A new publication needed to establish a recognisable visual language from its first covers, while giving every editorial story its own character and meeting the needs of partners including Puma and Nike.',
    goals: ['Establish the magazine’s launch identity', 'Give each story a distinctive visual narrative', 'Create publication-ready commercial work'],
    snapshot: [{ label: 'Editorial scale', value: 'Three to four covers' }, { label: 'Formats', value: 'Print, web and social' }, { label: 'Brand partners', value: 'Puma and Nike' }],
    approach: 'We worked closely with the creative director to interpret each brief on location, balancing technical execution and editorial storytelling while protecting the magazine’s overall aesthetic.',
    approachDetail: 'Each story called for a different visual response, so collaboration was central. Lighting, framing and location choices were used to support the subject and narrative of an issue while recurring standards in colour and finish helped the publication begin forming a coherent point of view.',
    solution: 'We photographed the inaugural cover series, supporting editorials and partner campaigns, then curated, edited and colour graded final selections for magazine layouts, digital platforms and marketing.',
    solutionDetail: 'The final edit was designed for more than a single cover placement. Publication-ready selections gave the editorial team flexibility across features and launch communications, while the commercial work met the storytelling needs of the magazine’s global brand partners.',
    deliverables: ['Cover photography', 'Editorial features', 'Puma and Nike campaign photography', 'On-location production', 'Image curation', 'Editing and colour grading'],
    outcome: 'The photography helped Culture Club enter the market with confidence and a defined visual standard. It also showed that the publication’s editorial language could extend credibly into commercial partnerships without losing its own identity.',
    metrics: [{ value: '3–4', label: 'Magazine covers photographed' }],
    results: ['A clear visual identity for the publication’s launch phase', 'Editorial imagery delivered for print and digital use', 'Commercial campaigns produced for recognised global brands', 'An ongoing relationship with the editorial team'],
  },
  omo: {
    brief: 'Capture OMO’s live brand activation and turn its energy, emotion and consumer interactions into a digital content library that could carry the campaign beyond the event.',
    challenge: 'The fast-paced environment involved multiple on-site stakeholders, strict brand standards and tight deadlines, while every photograph and film still needed to feel authentic rather than merely documentary.',
    goals: ['Capture genuine consumer moments', 'Extend the activation into digital channels', 'Deliver premium content at speed'],
    snapshot: [{ label: 'Activation', value: 'Rugby festival 2026' }, { label: 'Content', value: 'Photography, social video and hero assets' }, { label: 'Channels', value: 'Instagram, Facebook and digital' }],
    approach: 'We identified the key customer moments in the activation brief and focused production around real interactions with the OMO experience, shaping every asset for social and digital use.',
    approachDetail: 'The goal was not simply to record attendance. We looked for expressions, gestures and brand interactions that communicated the spirit of the activation to someone who had not been there, while coordinating with the wider production team to cover all required campaign moments.',
    solution: 'We led photography and video production throughout the activation, combining hero imagery, social-first films, behind-the-scenes material and lifestyle content with professional editing and fast-turnaround delivery.',
    solutionDetail: 'A consistent post-production treatment brought different event conditions into one recognisable visual language. Assets were organised for immediate publishing as well as future use, allowing one live experience to keep working across a broader digital campaign.',
    deliverables: ['Activation photography', 'Social-first video', 'Hero campaign imagery', 'Behind-the-scenes content', 'Editing and colour grading', 'Rapid campaign delivery'],
    outcome: 'OMO left the activation with more than documentation: it had a versatile campaign library that could recreate the energy of the event across multiple channels. The work extended consumer engagement and demonstrated efficient delivery at the scale expected by an international FMCG brand.',
    results: ['A comprehensive content library for multiple digital channels', 'The live activation extended through digital-first storytelling', 'Campaign objectives delivered in a fast-paced production environment', 'Positive client feedback on the final assets'],
  },
  'nungu-diamonds': {
    brief: 'Bring Nungu Diamonds’ digital presence in line with the quality of its jewellery and create a stronger, more consistent journey for customers discovering new collections.',
    challenge: 'The website, social channels and product catalogue no longer reflected the premium experience the brand wanted customers to associate with it. New collections also needed a clearer launch system supported by useful customer data.',
    goals: ['Elevate the brand’s luxury positioning', 'Connect website, email and social into one experience', 'Improve collection launches and campaign measurement'],
    snapshot: [{ label: 'Engagement', value: 'Digital brand transformation' }, { label: 'Channels', value: 'Website, email and social' }, { label: 'Campaign scope', value: 'Three product collections' }],
    approach: 'We began with a brand and competitor audit across local and international luxury jewellery markets. Audience, customer and digital-performance insights shaped a strategy that linked positioning, content, communications and measurement to the business’s long-term goals.',
    approachDetail: 'Rather than treating the assignment as a visual redesign, we examined how customers encountered the brand from first discovery through enquiry. This revealed an opportunity to make every touchpoint feel more considered while creating a clearer feedback loop between content, customer behaviour and future campaign planning.',
    solution: 'Working with specialist partners, we refreshed the brand’s digital expression without losing existing equity. The system connected a new collection campaign, premium lookbook and catalogue, website consultation, email marketing and analytics across three product collections.',
    solutionDetail: 'New campaign photography and existing 3D renders were brought into one elevated social system. Newsletter journeys supported collection launches, while Google Analytics and improved customer-data practices gave the team a more useful view of how audiences responded across the digital experience.',
    deliverables: ['Brand audit and positioning', 'Campaign creative direction and production', 'Lookbook and product catalogue', 'Website and email strategy', 'Google Analytics and campaign tracking', 'Social content system'],
    outcome: 'The refresh gave Nungu Diamonds a digital presence that better matched the craftsmanship of the product. Just as importantly, it left the business with connected systems for launching collections, maintaining consistency and learning from customer behaviour over time.',
    results: ['A more premium and cohesive online identity', 'Growth across digital and social platforms', 'Increased enquiries and conversions through digital channels', 'A scalable content and distribution system', 'Better customer data for future campaign planning'],
  },
  'luto-rsa': {
    brief: 'Introduce several new fashion brands on Luto RSA’s marketplace through a premium lifestyle campaign, then build a large e-commerce library for the collections that followed.',
    challenge: 'Each featured brand needed its own personality while the campaign still had to feel coherent as one Luto RSA experience across web, social and digital marketing.',
    goals: ['Launch multiple brands with one cohesive campaign', 'Create platform-ready photography and video', 'Build an e-commerce library that could scale'],
    snapshot: [{ label: 'Productions', value: 'Two major shoots' }, { label: 'Location', value: 'Johannesburg Botanical Gardens' }, { label: 'Channels', value: 'Web, social and digital marketing' }],
    approach: 'From the client brief, we developed a vibrant day-at-the-botanical-gardens concept. Research, styling, location and composition were considered through both a brand-consistency and marketing-performance lens.',
    approachDetail: 'The concept created enough visual freedom for the individual labels to retain their character while the shared environment tied the marketplace together. Every frame was planned to work as campaign storytelling first, with practical crops and formats considered for the channels where the work would live.',
    solution: 'We led the campaign from concept through production, securing the Johannesburg Botanical Gardens location, directing talent and producing lifestyle photography, social video and a hero film. A second production created the high-volume e-commerce library.',
    solutionDetail: 'Production planning covered permits, styling, talent direction and a full-day location schedule. The follow-up e-commerce shoot used the same attention to consistency at a much larger volume, creating a dependable library that teams could draw from after the launch campaign ended.',
    deliverables: ['Campaign concept and art direction', 'Full-day lifestyle production', 'Hero campaign film', 'Social-first reels', 'Campaign photography library', 'E-commerce product photography'],
    outcome: 'The first campaign gave the marketplace a unified, energetic launch language; the second translated that relationship into a substantial commerce asset base. Together they supported brand awareness, everyday publishing and product discovery without sacrificing the identity of the featured labels.',
    metrics: [{ value: '1', label: 'Hero campaign film' }, { value: '10', label: 'Social media reels' }, { value: '500+', label: 'E-commerce images' }],
    results: ['Multiple fashion brands launched with a unified visual identity', 'A comprehensive library tailored to the featured brands', 'Content built for web, social and digital marketing', 'Successful delivery led to a second major production'],
  },
  amante: {
    brief: 'Give an early-stage consumer brand the strategic foundation, market position and identity it needed before entering the market.',
    challenge: 'Without a cohesive strategy, Amante risked inconsistent communication, an unclear customer proposition and difficulty standing out in a competitive category.',
    goals: ['Define a clear market position', 'Align identity and messaging to the target audience', 'Build a foundation that can scale with the business'],
    snapshot: [{ label: 'Business stage', value: 'Early-stage brand' }, { label: 'Focus', value: 'Positioning, identity and messaging' }, { label: 'Growth horizon', value: 'Long-term and scalable' }],
    approach: 'We treated the assignment as a start-up growth challenge rather than a design exercise, using discovery, research and strategic workshops to understand the vision, audience and long-term commercial ambition.',
    approachDetail: 'Beginning with the business rather than the aesthetic prevented early visual choices from becoming arbitrary. Audience definition and competitive context helped clarify what the brand could own, how it should speak and which qualities needed to remain consistent as new products and campaigns were introduced.',
    solution: 'The resulting brand blueprint connected positioning, value proposition, audience definition, personality, tone of voice and messaging with visual and campaign direction for future growth.',
    solutionDetail: 'The framework gives future creative partners and internal decision-makers a shared reference point. Strategic recommendations for marketing and digital growth connect the identity to practical market activity, making the work useful beyond launch materials alone.',
    deliverables: ['Discovery and strategic workshops', 'Positioning and value proposition', 'Audience definition', 'Personality and tone of voice', 'Messaging framework', 'Visual and campaign direction'],
    outcome: 'Amante gained clarity before investing further in execution. The brand now has a coherent foundation for communicating with its intended customer, evaluating creative decisions and building recognition consistently as the business grows.',
    results: ['A clearly defined market position', 'A consistent identity and messaging system', 'Stronger understanding of the target customer', 'Strategic direction for future marketing', 'A framework designed to scale with the business'],
  },
  'k-keed': {
    brief: 'Create the defining artwork for K.Keed’s Bite the Bullet—an image capable of carrying the album’s emotion across streaming, press and its wider release campaign.',
    challenge: 'The artwork had to feel authentic to the artist, stand apart within South Africa’s contemporary music landscape and remain recognisable at every physical and digital scale.',
    goals: ['Translate the album’s story into one visual idea', 'Strengthen the artist’s identity', 'Create adaptable assets for every release channel'],
    snapshot: [{ label: 'Release', value: 'Bite the Bullet' }, { label: 'Format', value: 'Album artwork and visual identity' }, { label: 'Channels', value: 'Streaming, press and digital marketing' }],
    approach: 'Working with the artist and creative team, we translated the album’s story into a photographic concept. Lighting, composition, colour and post-production were shaped to balance expressive storytelling with a clean, timeless finish.',
    approachDetail: 'The central image needed to work simultaneously as a piece of visual art and a commercial identifier. That meant protecting emotional depth while creating a silhouette, palette and composition clear enough to remain distinctive when reduced to the size of a streaming thumbnail.',
    solution: 'We led concept development, art direction and photography through final artwork preparation, delivering high-resolution assets optimised for streaming platforms, digital marketing and press.',
    solutionDetail: 'Close collaboration with K.Keed kept the imagery grounded in the artist’s own identity. A considered selection and grading process then created consistency across the hero artwork and supporting promotional applications throughout the release campaign.',
    deliverables: ['Creative concept development', 'Art direction and photography', 'Lighting and studio production', 'Image selection and retouching', 'Colour grading', 'Platform-ready final artwork'],
    outcome: 'The finished artwork became the face of Bite the Bullet across its major release environments. It gave the campaign a cohesive visual centre while showing how photography can translate a musical idea into a culturally relevant, recognisable brand asset.',
    results: ['The final image became the album’s primary visual identity', 'One cohesive presence across streaming, press and promotion', 'Commercial artwork that remained true to the artist’s direction', 'The agency portfolio expanded into music and entertainment branding'],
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
