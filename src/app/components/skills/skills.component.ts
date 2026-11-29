import { Component } from '@angular/core';
import { SKILLS } from '../../data/portfolio';
import { CodingProfileComponent } from '../coding-profile/coding-profile.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CodingProfileComponent],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  readonly skills = SKILLS;
}
