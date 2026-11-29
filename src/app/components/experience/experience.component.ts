import { Component } from '@angular/core';
import { EDUCATION, EXPERIENCE } from '../../data/portfolio';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent {
  readonly experience = EXPERIENCE;
  readonly education = EDUCATION;
}
