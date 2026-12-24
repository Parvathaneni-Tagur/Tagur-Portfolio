import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';

export const themes = ['Ultraviolet', 'Solar', 'Porcelain'] as const;
type Theme = typeof themes[number];

function read(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* The current session still uses the selection. */ }
}

@Injectable({ providedIn: 'root' })
export class Appearance {
  readonly theme = signal<Theme>(themes.find(t => t === read('portfolio-theme')) ?? 'Ultraviolet');
  private readonly reducedMotion = matchMedia('(prefers-reduced-motion:reduce)');
  private readonly reduced = signal(this.reducedMotion.matches);
  private readonly trailChoice = signal(read('portfolio-cursor-trail'));
  readonly trailEnabled = computed(() => this.trailChoice() === null
    ? !this.reduced() : this.trailChoice() === 'on');

  constructor() {
    this.apply();
    const update = () => this.reduced.set(this.reducedMotion.matches);
    this.reducedMotion.addEventListener('change', update);
    inject(DestroyRef).onDestroy(() => this.reducedMotion.removeEventListener('change', update));
  }
  toggleTrail() {
    const choice = this.trailEnabled() ? 'off' : 'on';
    this.trailChoice.set(choice);
    save('portfolio-cursor-trail', choice);
  }
  choose(theme: Theme) {
    if (theme === this.theme()) return;
    document.documentElement.classList.add('theme-switching');
    this.theme.set(theme);
    save('portfolio-theme', theme);
    this.apply();
  }
  private apply() {
    document.documentElement.dataset['theme'] = this.theme();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',
      getComputedStyle(document.documentElement).getPropertyValue('--theme-paper').trim());
  }
}
