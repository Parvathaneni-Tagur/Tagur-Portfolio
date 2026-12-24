import { Component } from '@angular/core';
import { profile, projects, roles, skills, education, achievements } from './portfolio';
import { SiteHeader } from './site-header';
import { ProjectCard } from './project-card';

@Component({ selector: 'app-root', imports: [SiteHeader, ProjectCard], templateUrl: './app.html' })
export class App {
  readonly profile = profile;
  readonly projects = projects;
  readonly roles = roles;
  readonly skills = skills;
  readonly education = education;
  readonly achievements = achievements;
}
