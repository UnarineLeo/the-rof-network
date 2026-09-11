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
  video?: { src: string; poster: string; label: string };
  clientLine?: string;
  summary: string;
  impact: string;
}

export const PROJECTS: readonly Project[] = [
  { slug: 'milly-eyewear', client: 'Milly Eyewear', title: 'Brand Refinement & Product Launch Strategy', year: '2026', type: 'Brand strategy', industry: 'Fashion, eyewear & consumer brand', role: 'Creative director, brand strategist & marketing consultant', className: 'milly', image: 'assets/img/milly002.jpg', imagePosition: 'center 68%', gallery: ['assets/img/milly001.jpg', 'assets/img/milly003.jpg', 'assets/img/milly004.jpg'], video: { src: 'assets/img/milly005-10s.mp4', poster: 'assets/img/milly004.jpg', label: 'Product campaign film — 10 second edit' }, summary: 'A strategy-led campaign and visual refinement created to elevate new eyewear collections, strengthen product storytelling and build a more consistent premium brand experience.', impact: 'Milly gained a stronger, more recognisable market presence and a scalable visual system designed to support future collection launches.' },
  { slug: 'nungu-diamonds', client: 'Nungu Diamonds', title: 'Digital Brand Transformation & Marketing Strategy', year: '2025—2026', type: 'Brand strategy', industry: 'Luxury jewellery', role: 'Creative lead, marketing lead & brand strategist', className: 'nungu', image: 'assets/img/nungu001.jpg', imagePosition: 'center', gallery: ['assets/img/nungu002.jpg', 'assets/img/nungu003.jpg'], summary: 'A complete digital brand refresh that elevated luxury positioning across the website, email, social media, campaign content and customer communications.', impact: 'Nungu gained a more premium, cohesive digital identity and a scalable, data-informed marketing system for future collection launches.' },
  { slug: 'castle-double-malt', client: 'Castle Double Malt', clientLine: 'Castle Double Malt (Celebrity Services Africa & Promise Agency)', title: 'Social Content Production & Event Campaign Coverage', year: '2025', type: 'Campaign', industry: 'FMCG & beverage', role: 'Creative lead, photographer & videographer', className: 'castle', image: 'assets/img/Castle001.jpg', imagePosition: 'center', gallery: ['assets/img/Castle002.jpg', 'assets/img/Castle003.jpg', 'assets/img/Castle004.jpg'], video: { src: 'assets/img/castle-double-malt-10s.mp4', poster: 'assets/img/Castle004.jpg', label: 'Campaign reel — 6 second edit' }, summary: 'Social-first photography and video coverage for influencer campaigns and live activations, delivered within fast turnaround windows.', impact: 'Consistent, campaign-ready content extended live activations into digital stories while building trust through reliable delivery.' },
  { slug: 'culture-club', client: 'Culture Club Magazine', title: 'Editorial Cover Photography & Commercial Campaign Production', year: '2025', type: 'Editorial', industry: 'Editorial, fashion & lifestyle', role: 'Lead photographer & editorial photographer', className: 'culture', image: 'assets/img/CultureClub002.jpg', imagePosition: 'center 42%', gallery: ['assets/img/CultureClub001.jpg', 'assets/img/CultureClub003.jpg'], summary: 'Inaugural cover and editorial photography that established the publication’s visual identity while supporting campaigns for Puma and Nike.', impact: 'The work helped establish the magazine’s launch identity and supported commercial partnerships with globally recognised brands.' },
  { slug: 'sedza-zwau', client: 'Sedza Zwau', clientLine: 'Rofhiwa Kutama', title: 'Building a Contemporary African Art Platform Through Strategy, Storytelling & Visual Identity', year: '2025—Present', type: 'Culture', industry: 'Art, photography, culture & creative direction', role: 'Founder, creative director, visual artist & brand strategist', className: 'sedza', image: 'assets/img/sedzazwau001.jpg', imagePosition: 'center 44%', gallery: ['assets/img/sedzazwau002.jpg', 'assets/img/sedzazwau003.jpg'], video: { src: 'assets/img/sedzazwau004-10s.mp4', poster: 'assets/img/sedzazwau003.jpg', label: 'Sedza Zwau campaign film — 10 second edit' }, summary: 'A multidisciplinary platform rooted in Venda philosophy, bringing photography, film, language and digital storytelling into one cultural project.', impact: 'An original cultural platform and intellectual property built to grow across exhibitions, publishing, print, film and digital media.' },
  { slug: 'omo', client: 'OMO', clientLine: 'OMO (Celebrity Services Africa / Unilever South Africa)', title: 'Brand Activation Content Production & Experiential Campaign Coverage', year: '2025', type: 'Campaign', industry: 'FMCG & consumer goods', role: 'Creative director, lead photographer & videographer', className: 'omo', image: 'assets/img/OMO DAY 1 - STORIES_-4.jpg', imagePosition: 'center', gallery: ['assets/img/omo002.jpg', 'assets/img/omo003.jpg', 'assets/img/omo004.jpg'], summary: 'Premium photography and video production for a live activation, extending the campaign through social-first storytelling and fast-turnaround delivery.', impact: 'A versatile, digital-first asset library extended the activation beyond the event and strengthened authentic consumer storytelling.' },
  { slug: 'amante', client: 'Amante', title: 'Building a Brand from the Ground Up: Brand Strategy & Identity Development', year: '2025', type: 'Brand strategy', industry: 'Consumer brand & lifestyle', role: 'Brand strategist, creative director, marketing consultant & campaign development', className: 'amante', image: 'assets/img/amante001.jpg', imagePosition: 'center', gallery: ['assets/img/amante002.jpg', 'assets/img/amante003.jpg', 'assets/img/amante004.jpg'], summary: 'Foundational brand strategy and identity development that gave a new lifestyle brand a clear position, message and platform for future growth.', impact: 'A strategy-led foundation reduced ambiguity around positioning and gave every future brand and marketing decision a clear direction.' },
];

export interface CaseStudyDetails {
  challenge: readonly string[];
  scale?: readonly { label: string; value: string }[];
  approach: readonly string[];
  solution: readonly string[];
  solutionItems: readonly string[];
  solutionOutro?: string;
  outcome: readonly string[];
  results: readonly string[];
  businessImpact: readonly string[];
  contributions: readonly string[];
  metrics?: readonly { value: string; label: string }[];
}

export const CASE_STUDY_DETAILS: Readonly<Record<string, CaseStudyDetails>> = {
  'nungu-diamonds': {
    challenge: [
      "Nungu Diamonds had established itself as a respected luxury jewellery brand, but its digital presence no longer reflected the quality of its products or the premium experience it wanted customers to associate with the brand. The website required a redesign, social media lacked consistency and strategic direction, and marketing collateral including the product catalogue needed to better communicate the brand's craftsmanship and luxury positioning.",
      "The business also wanted to launch new collections more effectively while creating a stronger and more consistent customer journey across all digital touchpoints.",
    ],
    approach: [
      "I began with a comprehensive brand audit to understand the business, its target audience, existing customer data, and current digital performance. This included analysing competitors across both local and international luxury jewellery markets to identify opportunities for differentiation.",
      "Rather than focusing solely on aesthetics, the objective was to build a strategy that aligned the brand's digital identity with its long-term business goals. The research informed recommendations across brand positioning, content strategy, customer communications, and digital marketing.",
    ],
    solution: ["Working closely with the client and specialist partners within THE ROF NETWORK, we executed a complete digital brand refresh while retaining the equity of the existing brand."],
    solutionItems: [
      "Creative direction and production of a new campaign for the latest jewellery collection.",
      "Design and development of a premium collection lookbook and product catalogue.",
      "Strategic consultation on a redesigned website in collaboration with a web developer.",
      "Implementation of an email marketing and newsletter strategy to launch and promote new collections.",
      "Introduction of Google Analytics and campaign tracking across three product collections to support data-driven marketing decisions.",
      "Collaboration with a data analytics partner to improve customer data quality and establish a more informed content planning process.",
      "Development and refurbishment of social media assets using both new campaign photography and existing 3D renders to create a consistent and elevated visual identity.",
    ],
    outcome: ["The project significantly strengthened Nungu Diamonds' digital presence and positioned the brand more confidently within the luxury market."],
    results: [
      "A more premium and cohesive online brand identity.",
      "Improved customer perception and positive client feedback.",
      "Growth across digital and social media platforms.",
      "Increased enquiries and conversions through digital channels.",
      "A scalable content production and distribution system that continues to support ongoing marketing activities.",
      "Better use of customer data to guide future marketing decisions and campaign planning.",
    ],
    businessImpact: [
      "Elevated the brand's digital credibility through a complete visual and strategic refresh.",
      "Established a data-driven marketing framework to support future campaigns.",
      "Improved consistency across the website, email marketing, and social media.",
      "Created scalable marketing systems that supported ongoing customer engagement and new collection launches.",
    ],
    contributions: ["Brand Audit", "Brand Strategy", "Luxury Brand Positioning", "Creative Direction", "Marketing Strategy", "Campaign Development (campaign photography and photography)", "Website Strategy", "Email Marketing", "Data-Driven Marketing", "Google Analytics", "Product Photography", "Art Direction", "Content Strategy", "Social Media Strategy"],
  },
  'luto-rsa': {
    challenge: [
      "Luto RSA was preparing to launch several new brands on its online marketplace and required a premium campaign that would introduce these collections across both its website and social media channels. The objective was to create engaging visual content that reflected the personality of each brand while maintaining a cohesive visual identity for the marketplace.",
      "Following the success of the initial campaign, Luto RSA partnered with THE ROF NETWORK for a second time to produce an extensive library of e-commerce imagery for new collections across multiple brands.",
    ],
    approach: [
      "Working from the client's creative brief, I developed a campaign concept that centred around a vibrant day at the botanical gardens, bringing the client's vision to life while introducing our own creative perspective.",
      "We conducted visual research and developed a mood board that balanced the client's objectives with content that would resonate with Luto RSA's target audience. Every creative decision, from styling and location selection to shot composition, was made with both marketing performance and brand consistency in mind.",
    ],
    solution: ["I led the creative direction and production of the campaign from concept through to execution.", "Working alongside a producer, we:"],
    solutionItems: [
      "Secured permits for the Johannesburg Botanical Gardens as the campaign location.",
      "Planned and coordinated a full-day lifestyle production.",
      "Produced campaign photography and video for multiple fashion brands.",
      "Directed talent and managed on-set creative execution.",
      "Created a hero campaign film to support the marketplace launch.",
      "Delivered a comprehensive content library for website, social media and digital marketing.",
      "Returned for a second production to create a large-scale e-commerce image library for newly launched collections.",
    ],
    outcome: ["The campaign successfully launched multiple fashion brands with a cohesive and engaging visual identity across Luto RSA's digital platforms."],
    results: [
      "Delivery of a hero campaign film for the marketplace launch.",
      "Production of 10 social media reels for digital marketing.",
      "Creation of a comprehensive photography library tailored to each featured brand.",
      "Delivery of more than 500 professionally produced e-commerce images for the second campaign.",
      "A strong client relationship that resulted in repeat business and a second major production.",
    ],
    businessImpact: [
      "Successfully launched multiple fashion brands with a unified campaign.",
      "Strengthened Luto RSA's visual identity across web and social platforms.",
      "Built a scalable content library to support ongoing marketing activities.",
      "Demonstrated long-term value through repeat client engagement.",
      "Produced high-quality creative assets designed to support both brand awareness and online sales.",
    ],
    contributions: ["Creative Direction", "Campaign Strategy", "Production Management", "Photography", "Videography", "Art Direction", "E-commerce Photography", "Lifestyle Campaign Production", "Location Production", "Team Leadership"],
    metrics: [{ value: "1", label: "Hero campaign film" }, { value: "10", label: "Social media reels" }, { value: "500+", label: "E-commerce images" }],
  },
  'castle-double-malt': {
    challenge: [
      "Castle Double Malt required high-quality, social media-ready content to support its influencer campaigns and brand activations throughout the year. The objective was to capture the energy of multiple live events while producing content that aligned precisely with the brand's visual identity and social media standards.",
      "Working with an established national brand meant every deliverable needed to adhere to strict creative guidelines while being produced within tight turnaround times.",
    ],
    scale: [
      { label: "Client", value: "Castle Double Malt (CSA & Promise Agency)" },
      { label: "Campaigns", value: "Multiple activations throughout 2025" },
      { label: "Content produced", value: "Photography, social media videos, promotional assets" },
      { label: "Channels", value: "Instagram, Facebook, digital marketing" },
      { label: "Deliverables", value: "Social-first campaign content, influencer coverage, event documentation" },
    ],
    approach: [
      "Each campaign was guided by a detailed creative brief provided by the client. My role was to interpret these requirements and execute them consistently across every event, ensuring that the content reflected the premium yet energetic personality of the Castle Double Malt brand.",
      "The focus was on capturing authentic moments, influencer interactions, and branded experiences while maintaining a polished, campaign-ready aesthetic suitable for immediate social media deployment.",
    ],
    solution: ["Across multiple brand activations, I led the production of photography and video content for Castle Double Malt's digital platforms."],
    solutionItems: [
      "Capturing live event photography and videography.",
      "Producing social-first content featuring influencers and event attendees.",
      "Creating promotional content to support upcoming activations.",
      "Colour grading and editing all assets to align with Castle Double Malt's established brand guidelines.",
      "Delivering content within fast turnaround timelines to support real-time and post-event marketing.",
    ],
    outcome: ["The content delivered successfully supported Castle Double Malt's social media campaigns throughout the year and met the client's creative expectations across multiple activations."],
    results: [
      "Delivery of high-quality photography and video content across several campaigns.",
      "Consistent execution in line with strict brand guidelines.",
      "Reliable on-time delivery for every activation.",
      "Additional content delivered beyond the original project scope on selected campaigns to maximise the client's content library.",
    ],
    businessImpact: [
      "Strengthened Castle Double Malt's digital storytelling across multiple live activations.",
      "Created engaging social-first content designed to increase audience engagement.",
      "Supported influencer marketing campaigns with premium visual assets.",
      "Demonstrated the ability to deliver consistently within the creative standards of a major FMCG brand.",
      "Built trust through reliable execution, responsiveness, and high-quality production.",
    ],
    contributions: ["Campaign Content Production", "Event Photography", "Event Videography", "Social Media Content", "Influencer Campaigns", "Colour Grading & Post-Production", "Brand Guideline Compliance", "Fast-Turnaround Content Delivery"],
  },
  'culture-club': {
    challenge: [
      "Culture Club Magazine was preparing to launch its inaugural magazine covers and required a photographer capable of translating each editorial story into compelling visual imagery. Alongside the magazine covers, the publication also required commercial campaign photography for brand collaborations with partners including Puma and Nike.",
      "The objective was to produce imagery that elevated the magazine's visual identity while supporting each issue's editorial narrative.",
    ],
    scale: [
      { label: "Campaigns", value: "Multiple magazine covers throughout 2025" },
      { label: "Content produced", value: "Photography" },
      { label: "Channels", value: "Instagram, Facebook, website" },
    ],
    approach: [
      "Working closely with the magazine's Creative Director, I interpreted each creative brief and executed the photography on location while ensuring every image aligned with the publication's artistic vision.",
      "The collaborative process required balancing technical execution with creative storytelling, allowing each cover and editorial feature to maintain its own unique identity while remaining consistent with the magazine's overall aesthetic.",
    ],
    solution: ["I photographed the magazine's first series of cover stories, capturing imagery that reflected the editorial direction of each issue.", "My responsibilities included:"],
    solutionItems: [
      "Photographing 3–4 magazine covers for the publication.",
      "Producing editorial photography for featured stories.",
      "Photographing commercial campaigns for partner brands including Puma and Nike.",
      "Editing and colour grading all final imagery.",
      "Delivering a curated selection of photographs for the editorial team to use across magazine covers, layouts and feature stories.",
    ],
    outcome: ["The project contributed to establishing Culture Club Magazine's visual identity during its launch phase and supported the publication's editorial storytelling through high-quality photography."],
    results: [
      "Successfully photographed multiple magazine covers.",
      "Produced editorial imagery for feature stories and commercial collaborations.",
      "Delivered publication-ready assets for both print and digital use.",
      "Built an ongoing working relationship with the editorial team through consistent creative execution.",
    ],
    businessImpact: [
      "Helped establish the visual identity of a newly launched publication.",
      "Produced high-quality editorial photography for print and digital media.",
      "Supported commercial partnerships with globally recognised brands, including Puma and Nike.",
      "Delivered professionally edited imagery suitable for magazine production and marketing.",
      "Strengthened the publication's visual storytelling through collaborative creative execution.",
    ],
    contributions: ["Editorial Photography", "Cover Photography", "Commercial Photography", "Creative Collaboration", "Photo Editing & Colour Grading", "Visual Storytelling", "On-location Production", "Editorial Content Creation"],
    metrics: [{ value: "3–4", label: "Magazine covers photographed" }],
  },
  'sedza-zwau': {
    challenge: [
      "Sedza Zwau began as a deeply personal exploration of identity, self-awareness and growth through the lens of contemporary African photography. The challenge was not simply to create a body of artistic work, but to develop an entire platform capable of communicating complex philosophical ideas to both local and international audiences.",
      "The objective was to transform a collection of photographs into a cohesive cultural project with its own visual language, narrative system and digital ecosystem—one that could exist across exhibitions, publications, film, social media and commercial platforms while remaining rooted in Venda philosophy.",
    ],
    approach: [
      "The project began with extensive conceptual research into indigenous Venda philosophy, language and storytelling traditions. Rather than documenting culture, I sought to reinterpret traditional proverbs as contemporary frameworks for discussing identity, healing, growth and introspection.",
      "From this foundation, I developed the strategic architecture of Sedza Zwau, defining its purpose, audience, messaging and long-term vision before creating any visual work. Every photograph, film, written essay and campaign was intentionally designed to contribute to a larger narrative.",
      "Alongside the artistic development, I planned a phased content strategy that would introduce the project through cinematic trailers, artwork releases, behind-the-scenes films, written essays and educational deconstruction videos, allowing audiences to engage with the work beyond the final images.",
      "Music also became a central storytelling device, with carefully curated soundtracks selected to reinforce the emotional atmosphere of each visual chapter and strengthen the audience's connection to the work.",
    ],
    solution: ["I conceived, developed and executed Sedza Zwau as a multidisciplinary creative platform combining photography, film, language and digital storytelling."],
    solutionItems: [
      "Developing the overarching brand strategy and conceptual framework.",
      "Creating the visual identity and creative direction for the project.",
      "Producing a complete body of fine art photography centred on Venda philosophical concepts.",
      "Writing artist statements, essays and supporting narrative content.",
      "Producing cinematic teaser films and promotional trailers to introduce the project.",
      "Developing educational deconstruction videos that unpack the meaning behind each artwork and proverb.",
      "Curating music and sound design to enhance the emotional impact of the films.",
      "Planning and executing a digital rollout strategy across social media platforms to build anticipation and audience engagement.",
      "Designing the project as a scalable platform capable of expanding into exhibitions, publications, print sales and international collaborations.",
    ],
    outcome: ["Sedza Zwau established itself as more than a photographic series—it became a living creative platform that continues to evolve across multiple mediums."],
    results: [
      "Created a distinctive visual identity rooted in contemporary African storytelling.",
      "Established a strategic framework for releasing artworks through interconnected campaigns rather than isolated images.",
      "Built a growing audience through a structured digital content strategy.",
      "Positioned the work for exhibitions, publications and commercial opportunities.",
      "Demonstrated the ability to combine strategic brand thinking with artistic practice and multidisciplinary creative execution.",
    ],
    businessImpact: [
      "Built an original intellectual property with long-term commercial and cultural potential.",
      "Established a recognisable creative brand capable of extending across exhibitions, publishing, print sales and digital media.",
      "Created a repeatable content ecosystem that maximises the value of every artwork through photography, film, essays and educational content.",
      "Positioned the practice for international audiences while remaining authentically rooted in African philosophy.",
      "Demonstrated end-to-end leadership across strategy, branding, creative direction, production and marketing.",
    ],
    contributions: ["Brand Strategy", "Creative Strategy", "Creative Direction", "Visual Identity", "Fine Art Photography", "Film Direction", "Storytelling", "Cultural Research", "Narrative Development", "Content Strategy", "Campaign Planning", "Music Direction", "Video Production", "Digital Marketing", "Exhibition Planning", "Personal Brand Development"],
  },
  omo: {
    challenge: [
      "OMO required high-quality visual content to support a live brand activation and extend the campaign beyond the event itself. The objective was to capture the energy, authenticity and emotional moments of the activation while producing content suitable for social media, digital marketing and future brand communications.",
      "As with many large FMCG campaigns, the production required a fast-paced workflow, attention to detail and the ability to deliver premium content within tight deadlines while working alongside multiple stakeholders on site.",
    ],
    scale: [
      { label: "Client", value: "CSA South Africa / OMO" },
      { label: "Campaign", value: "Rugby festival 2026" },
      { label: "Content produced", value: "Photography, social media videos, hero film, promotional assets" },
      { label: "Channels", value: "Instagram, Facebook, digital marketing" },
      { label: "Deliverables", value: "Social-first campaign content, influencer coverage, event documentation" },
    ],
    approach: [
      "Before production, I reviewed the campaign objectives and activation brief to understand the key customer moments the brand wanted to communicate. Rather than simply documenting the event, I focused on creating content that showcased genuine interactions between consumers and the OMO brand while highlighting the overall campaign experience.",
      "Working closely with the production team, I ensured every image and video aligned with OMO's brand identity while remaining engaging and optimised for digital platforms.",
    ],
    solution: ["I led the visual production of the activation, capturing both photography and video throughout the event."],
    solutionItems: [
      "Live event photography documenting the full activation experience.",
      "Social-first video content designed for digital marketing.",
      "Hero campaign imagery highlighting key brand moments.",
      "Behind-the-scenes and lifestyle content to extend the campaign narrative.",
      "Professional editing and colour grading to ensure consistency with OMO's brand guidelines.",
      "Fast-turnaround delivery of campaign assets for immediate marketing use.",
    ],
    outcome: ["The campaign successfully documented the activation and provided OMO with a comprehensive library of marketing assets that could be used across multiple digital channels."],
    results: [
      "Delivery of premium photography and video content for the campaign.",
      "Creation of a versatile content library for ongoing digital marketing.",
      "Successful execution within a fast-paced live production environment.",
      "Positive client feedback through the successful delivery of campaign objectives.",
    ],
    businessImpact: [
      "Extended the reach of the live activation through digital-first content.",
      "Strengthened consumer engagement with authentic campaign storytelling.",
      "Delivered high-quality visual assets suitable for multiple marketing channels.",
      "Demonstrated the ability to execute large-scale FMCG productions efficiently while maintaining premium creative standards.",
      "Reinforced THE ROF NETWORK's capability to deliver for internationally recognised consumer brands.",
    ],
    contributions: ["Campaign Production", "Event Photography", "Event Videography", "Brand Activation Coverage", "Creative Direction", "Content Strategy", "Social Media Content", "Lifestyle Photography", "Post-Production", "Fast-Turnaround Content Delivery"],
  },
  amante: {
    challenge: [
      "Amante was in the early stages of building its business and required more than just a visual identity. The brand needed a clear strategic foundation that would define its purpose, positioning and personality before entering the market.",
      "Without a cohesive brand strategy, there was a risk of inconsistent messaging, an unclear customer proposition and difficulty standing out within a competitive market.",
    ],
    approach: [
      "I approached the project by treating the brand as a start-up rather than a design exercise. Before exploring visuals, I worked to understand the business, its vision, target audience and long-term commercial ambitions.",
      "Through research and strategic workshops, I developed the foundations that would guide every future marketing and branding decision. The focus was on creating a brand that was authentic, differentiated and capable of growing consistently across every customer touchpoint.",
    ],
    solution: ["I developed the foundational brand strategy that would serve as the blueprint for Amante's future growth.", "This included:"],
    solutionItems: [
      "Brand discovery and strategic workshops.",
      "Brand positioning and value proposition.",
      "Customer and audience definition.",
      "Brand personality and tone of voice.",
      "Messaging framework.",
      "Visual identity direction.",
      "Creative direction for future campaigns.",
      "Strategic recommendations for marketing and digital growth.",
    ],
    solutionOutro: "The outcome was a structured brand framework that aligned the business's vision with a clear and consistent market position.",
    outcome: ["The project provided Amante with a strategic foundation from which to build its business and communicate more effectively with its target audience."],
    results: [
      "A clearly defined market position.",
      "A consistent brand identity.",
      "Strategic direction for future marketing activities.",
      "A stronger understanding of its target customer.",
      "A framework that could scale alongside the business.",
    ],
    businessImpact: [
      "Established the strategic foundations for a new brand entering the market.",
      "Created a consistent framework for future branding and marketing.",
      "Reduced ambiguity around customer positioning and messaging.",
      "Enabled future creative work to be guided by strategy rather than assumptions.",
      "Positioned the business for sustainable long-term growth.",
    ],
    contributions: ["Luxury Brand Positioning", "Creative Direction", "Campaign Development (campaign photography and photography)", "Product Photography", "Art Direction", "Content Strategy"],
  },
  'k-keed': {
    challenge: [
      "K.Keed was preparing to release a new body of work and required an album cover that would become the visual identity of the project across streaming platforms, digital marketing, press coverage and promotional campaigns.",
      "The artwork needed to communicate the emotion and personality of the album while remaining instantly recognisable across both physical and digital formats. It was important that the imagery felt authentic to K.Keed's artistic identity while distinguishing the project within South Africa's contemporary music landscape.",
    ],
    approach: [
      "I approached the project by first understanding the creative direction behind the album and the story K.Keed wanted to communicate through the visuals.",
      "Working collaboratively with the artist and creative team, I translated these ideas into a photographic concept that balanced strong visual storytelling with a clean, timeless aesthetic. Every decision—from lighting and composition to colour and post-production—was made to reinforce the mood and identity of the album.",
      "The objective was to create an image that could function as both a piece of art and a recognisable commercial asset for the album's release.",
    ],
    solution: ["I led the photography and visual execution for the album artwork, producing imagery that became the face of the project across all distribution platforms."],
    solutionItems: [
      "Creative concept development.",
      "Art direction and photography.",
      "Lighting and studio production.",
      "Image selection and post-production.",
      "Colour grading and final artwork preparation.",
      "Delivery of high-resolution assets optimised for streaming platforms, digital marketing and press.",
    ],
    outcome: [
      "The final artwork successfully captured the creative vision of the project and became the primary visual identity for the album throughout its release campaign.",
      "The imagery was used across streaming platforms, promotional material and digital marketing, providing the project with a cohesive and recognisable visual presence.",
      "The collaboration further demonstrated the ability to work closely with artists to translate music into compelling visual storytelling.",
    ],
    results: [],
    businessImpact: [
      "Created the primary visual identity for a commercial music release.",
      "Strengthened the artist's brand through cohesive visual storytelling.",
      "Produced high-quality artwork suitable for streaming platforms, press and promotional campaigns.",
      "Demonstrated the ability to collaborate with artists within the music industry to develop culturally relevant creative work.",
      "Expanded THE ROF NETWORK's portfolio into entertainment and music branding.",
    ],
    contributions: ["Creative Direction", "Album Artwork", "Editorial Photography", "Portrait Photography", "Art Direction", "Visual Identity", "Creative Concept Development", "Photo Editing", "Commercial Photography"],
  },
  'milly-eyewear': {
    challenge: [
      "Milly Eyewear was entering an exciting stage of growth and required a stronger brand presence to support the launch of new collections. While the products reflected the quality and ambition of the business, the brand needed a more refined visual identity, stronger product storytelling and a cohesive marketing approach that would resonate with its target audience.",
      "The challenge was to create a premium brand experience that extended across campaign imagery, digital content and product communications while maintaining authenticity and positioning the business for long-term growth.",
    ],
    approach: [
      "I began by understanding the brand's vision, target audience and commercial objectives before exploring creative solutions. Through research into the fashion and eyewear industry, I analysed competitor positioning, campaign aesthetics and emerging consumer trends to identify opportunities for differentiation.",
      "Rather than treating the project as a standalone campaign, I approached it as a broader brand-building exercise, ensuring that every creative decision reinforced Milly's identity and long-term positioning.",
    ],
    solution: ["Working closely with the client, I led the creative development of the campaign and contributed to refining the overall brand direction."],
    solutionItems: [
      "Developing the creative direction for new product campaigns.",
      "Producing premium lifestyle and product photography.",
      "Creating visual storytelling that highlighted the craftsmanship and personality of the eyewear collections.",
      "Developing campaign assets for digital marketing and social media.",
      "Refining the brand's visual identity to ensure consistency across customer touchpoints.",
      "Supporting the launch strategy for new product collections through cohesive marketing content.",
    ],
    outcome: ["The project resulted in a more refined and premium brand presentation that strengthened Milly Eyewear's digital presence and marketing communications."],
    results: [
      "A cohesive campaign that elevated the presentation of new collections.",
      "High-quality photography and creative assets for digital platforms.",
      "A stronger visual identity aligned with the brand's long-term ambitions.",
      "Marketing content that could be repurposed across social media, website and promotional campaigns.",
      "An enhanced customer experience through more consistent brand storytelling.",
    ],
    businessImpact: [
      "Elevated the brand's perceived value through premium creative direction.",
      "Strengthened product storytelling across digital marketing channels.",
      "Created a scalable visual identity to support future collection launches.",
      "Improved consistency across campaign, website and social media communications.",
      "Positioned the brand with a stronger and more recognisable presence within the fashion and eyewear market.",
    ],
    contributions: ["Brand Strategy"],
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
