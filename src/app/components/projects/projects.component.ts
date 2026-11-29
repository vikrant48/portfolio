import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROJECTS, SMALL_PROJECTS } from '../../data/portfolio';

@Component({
    selector: 'app-projects',
    imports: [RouterLink],
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  readonly projects = PROJECTS;
  readonly smallProjects = SMALL_PROJECTS;
}
