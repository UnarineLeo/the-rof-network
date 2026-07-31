import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular/standalone';

type PageName = 'home' | 'portfolio' | 'services' | 'growth';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonContent, RouterLink],
})
export class HomePage implements OnInit {
  private readonly route = inject(ActivatedRoute);

  page: PageName = 'home';
  menuOpen = false;
  selectedFilter = 'All work';

  readonly projects = [
    { client: 'Nungu Diamonds', title: 'Digital brand transformation', year: '2025—26', type: 'Brand strategy', className: 'nungu' },
    { client: 'Luto RSA', title: 'Lifestyle & e-commerce launch', year: '2024—25', type: 'Creative direction', className: 'luto' },
    { client: 'Castle Double Malt', title: 'Culture in real time', year: '2025', type: 'Campaign', className: 'castle' },
    { client: 'Culture Club', title: 'An inaugural point of view', year: '2025', type: 'Editorial', className: 'culture' },
    { client: 'Sedza Zwau', title: 'A platform rooted in Venda', year: '2025—Now', type: 'Cultural platform', className: 'sedza' },
    { client: 'OMO', title: 'The activation, extended', year: '2025', type: 'Content production', className: 'omo' },
    { client: 'Amante', title: 'Built from the ground up', year: '2024', type: 'Brand strategy', className: 'amante' },
    { client: 'K.Keed', title: 'Bite the Bullet', year: '2024', type: 'Visual identity', className: 'kkeed' },
  ];

  readonly services = [
    { no: '01', title: 'Brand Strategy', copy: 'Positioning, audience definition and a sharp strategic foundation that gives every creative decision a reason.', deliverables: ['Brand audits', 'Positioning', 'Messaging', 'Go-to-market'] },
    { no: '02', title: 'Creative Direction', copy: 'A distinctive visual and verbal world, carried from the first concept through production and delivery.', deliverables: ['Campaign concepts', 'Art direction', 'Editorial direction', 'Production oversight'] },
    { no: '03', title: 'Growth Marketing', copy: 'Connected marketing systems that turn attention into measurable movement and build momentum over time.', deliverables: ['Campaign planning', 'Content systems', 'Customer journeys', 'Analytics'] },
    { no: '04', title: 'Cultural Intelligence', copy: 'Research-led insight that helps brands participate in culture with relevance, care and a point of view.', deliverables: ['Consumer research', 'Trend mapping', 'Cultural strategy', 'Creative insight'] },
  ];

  readonly growthSteps = [
    { no: '01', word: 'Read', title: 'Understand the real problem', copy: 'We listen before we prescribe—immersing in the business, audience, category and cultural context.' },
    { no: '02', word: 'Orient', title: 'Create strategic clarity', copy: 'We define the position, value, audience and measures of success that will guide the work.' },
    { no: '03', word: 'Frame', title: 'Build the big idea', copy: 'Strategy becomes a creative platform: ownable, emotionally resonant and useful across channels.' },
    { no: '04', word: 'Make', title: 'Execute with intent', copy: 'We assemble the right collaborators and protect the central idea from concept through delivery.' },
    { no: '05', word: 'Move', title: 'Launch, learn, compound', copy: 'We read the response, measure impact and use what we learn to make the next move clearer.' },
  ];

  ngOnInit() {
    this.page = (this.route.snapshot.data['page'] as PageName) || 'home';
    window.scrollTo({ top: 0 });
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
    if (this.selectedFilter === 'Brand') return this.projects.filter((project) => project.type.includes('Brand') || project.type.includes('Visual'));
    if (this.selectedFilter === 'Campaigns') return this.projects.filter((project) => ['Campaign', 'Content production', 'Creative direction'].includes(project.type));
    return this.projects.filter((project) => ['Editorial', 'Cultural platform'].includes(project.type));
  }
}
