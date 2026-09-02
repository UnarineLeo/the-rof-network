import { Component } from '@angular/core';
import { SERVICES } from '../shared/content.data';
import { SiteLayoutComponent } from '../shared/site-layout/site-layout.component';

@Component({ selector: 'app-services', templateUrl: './services.page.html', imports: [SiteLayoutComponent] })
export class ServicesPage { readonly services = SERVICES; }
