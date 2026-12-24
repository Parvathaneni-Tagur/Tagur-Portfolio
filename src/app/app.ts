import { Component, DestroyRef, inject, signal } from '@angular/core';
import { profile, projects, roles, skills, education, achievements } from './portfolio';
import { SiteHeader } from './site-header';
import { ProjectCard } from './project-card';
import { Appearance, themes } from './appearance';
import { PointerTrail } from './pointer-trail';

@Component({ selector: 'app-root', imports: [SiteHeader, ProjectCard, PointerTrail], templateUrl: './app.html' })
export class App {
  readonly appearance = inject(Appearance);
  readonly themes = themes;
  readonly profile = profile;
  readonly projects = projects;
  readonly roles = roles;
  readonly skills = skills;
  readonly education = education;
  readonly achievements = achievements;
  readonly copyStatus = signal('');
  private resetCopy?: number;
  private readonly lifetime = inject(DestroyRef);

  constructor() {
    this.lifetime.onDestroy(() => window.clearTimeout(this.resetCopy));
  }

  async copyEmail(emailText: HTMLElement) {
    window.clearTimeout(this.resetCopy);
    try {
      await navigator.clipboard.writeText(this.profile.email);
      if (this.lifetime.destroyed) return;
      this.copyStatus.set('Copied');
      this.resetCopy = window.setTimeout(() => this.copyStatus.set(''), 2200);
    } catch {
      if (this.lifetime.destroyed) return;
      const range = document.createRange();
      range.selectNodeContents(emailText);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      this.copyStatus.set('Copy unavailable. Use the selected email address to copy manually.');
    }
  }
}
