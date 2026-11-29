import { Component, OnInit, inject } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { ExperienceComponent } from '../../components/experience/experience.component';
import { ProjectsComponent } from '../../components/projects/projects.component';
import { SkillsComponent } from '../../components/skills/skills.component';
import { ContactComponent } from '../../components/contact/contact.component';
import { SeoService } from '../../services/seo.service';

@Component({
    selector: 'app-home',
    imports: [HeroComponent, ExperienceComponent, ProjectsComponent, SkillsComponent, ContactComponent],
    template: `
    <app-hero></app-hero>
    <app-experience></app-experience>
    <app-projects></app-projects>
    <app-skills></app-skills>
    <app-contact></app-contact>
  `
})
export class HomeComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.set({
      title: 'Vikrant Chauhan · Software Engineer',
      description:
        'Vikrant Chauhan, Software Development Engineer at PeopleStrong. Java and Spring Boot backends, and LLM systems: tool-calling agents, RAG and evals.',
      path: '/',
    });
  }
}
