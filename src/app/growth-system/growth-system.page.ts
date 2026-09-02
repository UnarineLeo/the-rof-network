import { Component } from '@angular/core';
import { GROWTH_STEPS } from '../shared/content.data';
import { SiteLayoutComponent } from '../shared/site-layout/site-layout.component';

@Component({ selector: 'app-growth-system', templateUrl: './growth-system.page.html', imports: [SiteLayoutComponent] })
export class GrowthSystemPage { readonly growthSteps = GROWTH_STEPS; }
