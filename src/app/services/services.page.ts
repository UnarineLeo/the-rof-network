import { Component, ViewEncapsulation } from '@angular/core';
import { SERVICES } from '../shared/content.data';
import { SiteLayoutComponent } from '../shared/site-layout/site-layout.component';

@Component({
  selector: 'app-services',
  templateUrl: './services.page.html',
  styleUrls: ['./services.page.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [SiteLayoutComponent],
})
export class ServicesPage { readonly services = SERVICES; }
