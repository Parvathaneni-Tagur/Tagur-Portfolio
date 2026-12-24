import { Component, input } from '@angular/core';
import { projects } from './portfolio';

@Component({
  selector: 'app-project-card',
  template: `
    <article class="project">
      <div class="project-band"><span class="project-mark" aria-hidden="true">{{ project().mark }}</span><span>{{ project().category }}</span></div>
      <div class="project-body"><small>{{ project().company }}</small><h3>{{ project().name }}</h3>
        <p>{{ project().summary }}</p>
        <ul>@for (feature of project().features; track feature) { <li>{{ feature }}</li> }</ul>
        <div class="tags">@for (tech of project().stack; track tech) { <span>{{ tech }}</span> }</div>
      </div>
    </article>`
})
export class ProjectCard { readonly project = input.required<(typeof projects)[number]>(); }
