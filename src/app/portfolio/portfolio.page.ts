import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../shared/content.data';
import { SiteLayoutComponent } from '../shared/site-layout/site-layout.component';

@Component({ selector: 'app-portfolio', templateUrl: './portfolio.page.html', imports: [RouterLink, SiteLayoutComponent] })
export class PortfolioPage {
  selectedFilter = 'All work';
  readonly projects = PROJECTS;
  readonly filters = ['All work', 'Strategy', 'Production', 'Culture'];

  setFilter(filter: string) { this.selectedFilter = filter; }
  visibleProjects() {
    if (this.selectedFilter === 'All work') return this.projects;
    if (this.selectedFilter === 'Strategy') return this.projects.filter(project => project.type === 'Brand strategy');
    if (this.selectedFilter === 'Production') return this.projects.filter(project => ['Campaign', 'Creative production'].includes(project.type));
    return this.projects.filter(project => ['Editorial', 'Culture'].includes(project.type));
  }
}
