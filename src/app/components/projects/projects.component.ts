import { Component } from '@angular/core';
import { PROJECTS, SMALL_PROJECTS } from '../../data/portfolio';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  readonly projects = PROJECTS;
  readonly smallProjects = SMALL_PROJECTS;
}
