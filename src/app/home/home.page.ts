import { Component, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular/standalone';

type PageName = 'home' | 'portfolio' | 'services' | 'growth';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent, RouterLink],
})
export class HomePage implements OnInit, OnDestroy {
  @ViewChild(IonContent) private content?: IonContent;

  private readonly route = inject(ActivatedRoute);
  private heroAutoplayTimer?: ReturnType<typeof setInterval>;
  private heroTouchStartX = 0;

  page: PageName = 'home';
  menuOpen = false;
  selectedFilter = 'All work';
  activeHeroSlide = 0;
  heroPaused = false;

  readonly heroSlides = [
    { image: 'assets/img/bts_-12.webp', alt: 'Fashion campaign photographed by The ROF Network', discipline: 'Creative production', location: 'Johannesburg · 2025', position: 'center 31%' },
    { image: 'assets/img/NUNGU DIAMONDS RINGS_-22.webp', alt: 'Diamond rings photographed for Nungu Diamonds', discipline: 'Luxury brand direction', location: 'Nungu · 2025', position: 'center' },
    { image: 'assets/img/OMO DAY 1 - STORIES_-4.webp', alt: 'OMO live rugby activation photographed by The ROF Network', discipline: 'Campaign coverage', location: 'OMO · 2026', position: 'center' },
    { image: 'assets/img/AMANTE COLLECTION_-195.webp', alt: 'Amante jewellery campaign portrait detail', discipline: 'Art direction', location: 'Amante · 2025', position: 'center' },
  ];

  readonly projects = [
    { client: 'Nungu Diamonds', title: 'Digital brand transformation', year: '2025—26', type: 'Brand strategy', className: 'nungu', image: 'assets/img/NUNGU DIAMONDS RINGS_-22.webp', imagePosition: 'center', summary: 'A premium digital refresh connecting positioning, campaign direction, customer data and collection launches.', impact: 'A more cohesive luxury presence, stronger customer perception and a scalable marketing system.' },
    { client: 'Luto RSA', title: 'Lifestyle & e-commerce launch', year: '2025—26', type: 'Creative production', className: 'luto', image: 'assets/img/11LUTO.webp', imagePosition: 'center', summary: 'A botanical-garden campaign and high-volume e-commerce production built for a multi-brand marketplace.', impact: 'A hero film, ten social reels and more than 500 e-commerce images delivered across two productions.' },
    { client: 'Castle Double Malt', title: 'Culture in real time', year: '2025', type: 'Campaign', className: 'castle', image: 'assets/img/Castle.webp', imagePosition: 'center', summary: 'Fast-turnaround event photography and social-first film across a year of national brand activations.', impact: 'Consistent, campaign-ready storytelling delivered to strict FMCG brand standards.' },
    { client: 'Culture Club', title: 'An inaugural point of view', year: '2025', type: 'Editorial', className: 'culture', image: 'assets/img/bts_-12.webp', imagePosition: 'center 35%', summary: 'Cover stories and commercial editorials translating each issue into a distinct visual world.', impact: 'Multiple launch covers and partner campaigns for Puma and Nike.' },
    { client: 'Sedza Zwau', title: 'A living African art platform', year: '2025—Now', type: 'Culture', className: 'sedza', image: 'assets/img/bts_-16.webp', imagePosition: 'center 34%', summary: 'Venda philosophy reimagined through photography, film, language and a connected digital narrative.', impact: 'An original cultural property built to scale into exhibitions, publishing and international collaboration.' },
    { client: 'OMO', title: 'The activation, extended', year: '2026', type: 'Campaign', className: 'omo', image: 'assets/img/OMO DAY 1 - STORIES_-4.webp', imagePosition: 'center', summary: 'Live brand activation coverage shaped into a versatile library of photography and social-first video.', impact: 'Authentic event moments extended into ongoing digital campaign value.' },
    { client: 'Amante', title: 'Built from the ground up', year: '2025', type: 'Brand strategy', className: 'amante', image: 'assets/img/AMANTE COLLECTION_-195.webp', imagePosition: 'center', summary: 'A strategic foundation defining the brand position, audience, voice and future creative direction.', impact: 'A clear, consistent framework designed to scale with the business.' },
    { client: 'K.Keed', title: 'Bite the Bullet', year: '2025', type: 'Creative production', className: 'kkeed', image: 'assets/img/GALXBOY_SUNCITY_DAY1-7.webp', imagePosition: 'center', summary: 'Photography and art direction translating a new body of music into a recognisable visual identity.', impact: 'A cohesive album world across streaming, press and digital promotion.' },
    { client: 'Milly Eyewear', title: 'A sharper point of view', year: '2026', type: 'Brand strategy', className: 'milly', image: 'assets/img/22AMANTE.webp', imagePosition: 'center', summary: 'Brand refinement, premium campaign imagery and a connected product launch strategy.', impact: 'Stronger product storytelling and a scalable visual system for future collection launches.' },
  ];

  readonly services = [
    { no: '01', title: 'Brand Strategy', copy: 'Positioning, audience definition and a sharp strategic foundation that gives every creative decision a reason.', deliverables: ['Brand audits', 'Positioning', 'Messaging systems', 'Go-to-market'] },
    { no: '02', title: 'Creative Direction', copy: 'A distinctive visual and verbal world, carried from the first concept through production and delivery.', deliverables: ['Campaign concepts', 'Art direction', 'Editorial direction', 'Production oversight'] },
    { no: '03', title: 'Creative Production', copy: 'High-craft visual production built to work across every place the audience meets the brand.', deliverables: ['Content production', 'Editorial photography', 'Brand films & TVC', 'Campaign rollouts'] },
    { no: '04', title: 'Growth Marketing', copy: 'Connected marketing systems that turn attention into measurable movement and build momentum over time.', deliverables: ['Campaign planning', 'Content systems', 'Customer journeys', 'Analytics'] },
    { no: '05', title: 'Cultural Intelligence', copy: 'Research-led insight that helps brands participate in culture with relevance, care and a point of view.', deliverables: ['Consumer research', 'Trend mapping', 'Cultural strategy', 'Creative insight'] },
  ];

  readonly growthSteps = [
    { no: '01', word: 'Understand', title: 'Listen before offering solutions', copy: 'Stakeholder conversations, audits, market research and cultural observation reveal the real problem.' },
    { no: '02', word: 'Define', title: 'Turn research into clarity', copy: 'We define the position, audience, proposition, message and measures that will guide the work.' },
    { no: '03', word: 'Imagine', title: 'Make strategy felt', copy: 'We develop intentional creative concepts that solve the business problem and connect emotionally.' },
    { no: '04', word: 'Build', title: 'Protect the idea in execution', copy: 'The right specialists bring the work to life across campaigns, film, digital and brand experiences.' },
    { no: '05', word: 'Measure', title: 'Learn from the real world', copy: 'We combine audience feedback and performance data to sharpen the next creative move.' },
  ];

  ngOnInit() {
    this.page = (this.route.snapshot.data['page'] as PageName) || 'home';
    window.scrollTo({ top: 0 });
    if (this.page === 'home' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.startHeroAutoplay();
    }
  }

  ngOnDestroy() {
    this.pauseHeroAutoplay();
  }

  ionViewDidEnter() {
    if (this.page === 'home') void this.content?.scrollToTop(0);
  }

  goHome() {
    this.closeMenu();
    if (this.page === 'home') void this.content?.scrollToTop(450);
  }

  showHeroSlide(index: number) {
    this.activeHeroSlide = (index + this.heroSlides.length) % this.heroSlides.length;
    if (!this.heroPaused) this.restartHeroAutoplay();
  }

  previousHeroSlide() {
    this.showHeroSlide(this.activeHeroSlide - 1);
  }

  nextHeroSlide() {
    this.showHeroSlide(this.activeHeroSlide + 1);
  }

  toggleHeroAutoplay() {
    this.heroPaused = !this.heroPaused;
    this.heroPaused ? this.pauseHeroAutoplay() : this.startHeroAutoplay();
  }

  startHeroAutoplay() {
    this.pauseHeroAutoplay();
    if (this.heroPaused) return;
    this.heroAutoplayTimer = setInterval(() => {
      this.activeHeroSlide = (this.activeHeroSlide + 1) % this.heroSlides.length;
    }, 5500);
  }

  pauseHeroAutoplay() {
    if (this.heroAutoplayTimer) clearInterval(this.heroAutoplayTimer);
    this.heroAutoplayTimer = undefined;
  }

  resumeHeroAutoplay() {
    if (!this.heroPaused) this.startHeroAutoplay();
  }

  onHeroTouchStart(event: TouchEvent) {
    this.heroTouchStartX = event.touches[0]?.clientX ?? 0;
    this.pauseHeroAutoplay();
  }

  onHeroTouchEnd(event: TouchEvent) {
    const distance = (event.changedTouches[0]?.clientX ?? this.heroTouchStartX) - this.heroTouchStartX;
    if (Math.abs(distance) > 45) distance > 0 ? this.previousHeroSlide() : this.nextHeroSlide();
    this.resumeHeroAutoplay();
  }

  private restartHeroAutoplay() {
    this.pauseHeroAutoplay();
    this.startHeroAutoplay();
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  setFilter(filter: string) {
    this.selectedFilter = filter;
  }

  visibleProjects() {
    if (this.selectedFilter === 'All work') return this.projects;
    if (this.selectedFilter === 'Strategy') return this.projects.filter((project) => project.type === 'Brand strategy');
    if (this.selectedFilter === 'Production') return this.projects.filter((project) => ['Campaign', 'Creative production'].includes(project.type));
    return this.projects.filter((project) => ['Editorial', 'Culture'].includes(project.type));
  }
}
