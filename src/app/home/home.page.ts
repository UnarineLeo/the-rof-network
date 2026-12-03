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
  private heroAutoplayTimer?: ReturnType<typeof setTimeout>;
  private heroTouchStartX = 0;
  activeHeroSlide = 0;
  heroPaused = false;
  readonly projects = PROJECTS;
  readonly services = SERVICES;
  readonly clientLogos = [
    { name: 'Nungu Diamonds', src: 'assets/logo/nungu.png', slug: 'nungu-diamonds' },
    { name: 'Luto RSA', src: 'assets/logo/luto_logo.webp', slug: 'luto-rsa' },
    { name: 'Castle Double Malt', src: 'assets/logo/castle malt.jpg', slug: 'castle-double-malt' },
    
    { name: 'OMO', src: 'assets/logo/omo.png', slug: 'omo' },
  ];
  readonly heroSlides = [
    { kind: 'video', src: 'assets/img/sedzazwau004-10s.mp4', poster: 'assets/img/sedzazwau002.jpg', alt: 'Sedza Zwau campaign film', discipline: 'Campaign film', location: 'Sedza Zwau · 2025–Present', position: 'center', mobilePosition: 'center' },
    { kind: 'image', src: 'assets/img/sedzazwau001.jpg', alt: 'Fine-art portrait from the Sedza Zwau cultural platform', discipline: 'Fine-art photography', location: 'Sedza Zwau · 2025–Present', position: 'center 44%', mobilePosition: '52% 44%' },
    { kind: 'video', src: 'assets/img/milly005-10s.mp4', poster: 'assets/img/milly002.jpg', alt: 'Milly Eyewear product launch campaign film', discipline: 'Campaign direction', location: 'Milly Eyewear · 2026', position: 'center', mobilePosition: 'center' },
    { kind: 'image', src: 'assets/img/milly001.jpg', alt: 'Milly Eyewear product campaign photography', discipline: 'Campaign photography', location: 'Milly Eyewear · 2026', position: 'center', mobilePosition: 'center' },
    { kind: 'video', src: 'assets/img/castle-double-malt-10s.mp4', poster: 'assets/img/Castle001.jpg', alt: 'Castle Double Malt campaign film', discipline: 'Campaign film', location: 'Castle Double Malt · 2025', position: 'center', mobilePosition: 'center' },
    { kind: 'image', src: 'assets/img/Castle001.jpg', alt: 'Live activation coverage for Castle Double Malt', discipline: 'Social content', location: 'Castle Double Malt · 2025', position: 'center 42%', mobilePosition: 'center 42%' },
    { kind: 'image', src: 'assets/img/OMO DAY 1 - STORIES_-4.jpg', alt: 'OMO live brand activation photographed by The ROF Network', discipline: 'Activation coverage', location: 'OMO · 2025', position: 'center 58%', mobilePosition: '35% 55%' },
    { kind: 'video', src: 'assets/img/luto-final-10s.mp4', poster: 'assets/img/luto002.jpg', alt: 'Luto RSA lifestyle campaign film', discipline: 'Campaign film', location: 'Luto RSA · 2025–2026', position: 'center', mobilePosition: 'center' },
    { kind: 'image', src: 'assets/img/luto001.jpg', alt: 'Lifestyle campaign produced for Luto RSA', discipline: 'Campaign production', location: 'Luto RSA · 2025–2026', position: 'center 32%', mobilePosition: '48% 28%' },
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
    const delay = 10000;
    this.heroAutoplayTimer = setTimeout(() => {
      this.activeHeroSlide = (this.activeHeroSlide + 1) % this.heroSlides.length;
      this.startHeroAutoplay();
    }, delay);
  }
  pauseHeroAutoplay() {
    if (this.heroAutoplayTimer) clearTimeout(this.heroAutoplayTimer);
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
