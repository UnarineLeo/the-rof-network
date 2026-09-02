import { Component, Input, ViewChild, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logoInstagram, mailOutline } from 'ionicons/icons';

export type PageName = 'home' | 'case-studies' | 'services' | 'growth';

@Component({
  selector: 'app-site-layout',
  templateUrl: './site-layout.component.html',
  styleUrls: ['../site.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [IonContent, IonIcon, RouterLink],
})
export class SiteLayoutComponent {
  @Input({ required: true }) activePage!: PageName;
  @ViewChild(IonContent) private content?: IonContent;

  menuOpen = false;

  constructor() {
    addIcons({ logoInstagram, mailOutline });
  }

  goHome() {
    this.closeMenu();
    if (this.activePage === 'home') void this.content?.scrollToTop(450);
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  scrollToTop() {
    void this.content?.scrollToTop(0);
  }
}
