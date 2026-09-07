import { Component, ViewChild, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CASE_STUDY_DETAILS, PROJECTS } from '../shared/content.data';
import { SiteLayoutComponent } from '../shared/site-layout/site-layout.component';

@Component({
  selector: 'app-case-study',
  templateUrl: './case-study.page.html',
  imports: [RouterLink, SiteLayoutComponent],
})
export class CaseStudyPage {
  @ViewChild(SiteLayoutComponent) private layout?: SiteLayoutComponent;
  private readonly route = inject(ActivatedRoute);
  private readonly paramMap = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });

  readonly project = computed(() => PROJECTS.find(project => project.slug === this.paramMap().get('slug')) ?? PROJECTS[0]);
  readonly details = computed(() => CASE_STUDY_DETAILS[this.project().slug]);
  readonly secondaryImage = computed(() => this.project().gallery?.[0] ?? this.project().image);
  readonly tertiaryImage = computed(() => this.project().gallery?.[1] ?? this.project().gallery?.[0] ?? this.project().image);
  readonly nextProject = computed(() => {
    const currentIndex = PROJECTS.findIndex(project => project.slug === this.project().slug);
    return PROJECTS[(currentIndex + 1) % PROJECTS.length];
  });

  showNextCase() {
    this.layout?.scrollToTop();
  }
}
