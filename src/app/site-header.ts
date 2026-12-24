import { Component, ElementRef, HostListener, signal, viewChild } from '@angular/core';
import { ReadingProgress } from './reading-progress';
@Component({
  selector: 'app-site-header',
  imports: [ReadingProgress],
  template: `<header><div class="wrap header-inner">
    <a class="brand" href="#top" (click)="open.set(false)">
      <img src="tagur-monochrome.jpg" width="44" height="44" alt=""> Parvathaneni Tagur
    </a>
    <button #toggle type="button" class="menu-toggle" aria-controls="navigation" [attr.aria-expanded]="open()" (click)="open.set(!open())">{{ open() ? 'Close ×' : 'Menu ☰' }}</button>
    <nav id="navigation" aria-label="Main" [class.open]="open()">
      @for (link of links; track link) { <a [href]="'#' + link.toLowerCase()" (click)="open.set(false)">{{ link }}</a> }
    </nav>
  </div><app-reading-progress /></header>`
})
export class SiteHeader {
  readonly links = ['About', 'Projects', 'Experience', 'Skills', 'Education', 'Contact'];
  readonly open = signal(false);
  readonly toggle = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');
  @HostListener('document:keydown.escape') close() {
    if (this.open()) { this.open.set(false); this.toggle().nativeElement.focus(); }
  }
}
