import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS, SERVICES } from '../shared/content.data';
import { SiteLayoutComponent } from '../shared/site-layout/site-layout.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  encapsulation: ViewEncapsulation.None,
  imports: [RouterLink, SiteLayoutComponent],
})
export class HomePage implements OnInit, OnDestroy {
  private heroAutoplayTimer?: ReturnType<typeof setInterval>;
  private heroTouchStartX = 0;
  activeHeroSlide = 0;
  heroPaused = false;
  readonly projects = PROJECTS;
  readonly services = SERVICES;
  readonly heroSlides = [
    { image: 'assets/img/bts_-12.webp', alt: 'Fashion campaign photographed by The ROF Network', discipline: 'Creative production', location: 'Johannesburg · 2025', position: 'center 31%' },
    { image: 'assets/img/NUNGU DIAMONDS RINGS_-22.webp', alt: 'Diamond rings photographed for Nungu Diamonds', discipline: 'Luxury brand direction', location: 'Nungu · 2025', position: 'center' },
    { image: 'assets/img/OMO DAY 1 - STORIES_-4.webp', alt: 'OMO live rugby activation photographed by The ROF Network', discipline: 'Campaign coverage', location: 'OMO · 2026', position: 'center' },
    { image: 'assets/img/AMANTE COLLECTION_-195.webp', alt: 'Amante jewellery campaign portrait detail', discipline: 'Art direction', location: 'Amante · 2025', position: 'center' },
  ];

  ngOnInit() {
    window.scrollTo({ top: 0 });
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) this.startHeroAutoplay();
  }
  ngOnDestroy() { this.pauseHeroAutoplay(); }
  showHeroSlide(index: number) {
    this.activeHeroSlide = (index + this.heroSlides.length) % this.heroSlides.length;
    if (!this.heroPaused) this.restartHeroAutoplay();
  }
  previousHeroSlide() { this.showHeroSlide(this.activeHeroSlide - 1); }
  nextHeroSlide() { this.showHeroSlide(this.activeHeroSlide + 1); }
  toggleHeroAutoplay() {
    this.heroPaused = !this.heroPaused;
    this.heroPaused ? this.pauseHeroAutoplay() : this.startHeroAutoplay();
  }
  startHeroAutoplay() {
    this.pauseHeroAutoplay();
    if (this.heroPaused) return;
    this.heroAutoplayTimer = setInterval(() => this.activeHeroSlide = (this.activeHeroSlide + 1) % this.heroSlides.length, 5500);
  }
  pauseHeroAutoplay() {
    if (this.heroAutoplayTimer) clearInterval(this.heroAutoplayTimer);
    this.heroAutoplayTimer = undefined;
  }
  resumeHeroAutoplay() { if (!this.heroPaused) this.startHeroAutoplay(); }
  onHeroTouchStart(event: TouchEvent) {
    this.heroTouchStartX = event.touches[0]?.clientX ?? 0;
    this.pauseHeroAutoplay();
  }
  onHeroTouchEnd(event: TouchEvent) {
    const distance = (event.changedTouches[0]?.clientX ?? this.heroTouchStartX) - this.heroTouchStartX;
    if (Math.abs(distance) > 45) distance > 0 ? this.previousHeroSlide() : this.nextHeroSlide();
    this.resumeHeroAutoplay();
  }
  private restartHeroAutoplay() { this.pauseHeroAutoplay(); this.startHeroAutoplay(); }
}
