import { Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS } from '../shared/content.data';
import { SiteLayoutComponent } from '../shared/site-layout/site-layout.component';

@Component({
  selector: 'app-case-studies',
  templateUrl: './case-studies.page.html',
  styleUrls: ['./case-studies.page.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, SiteLayoutComponent],
})
export class CaseStudiesPage {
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
