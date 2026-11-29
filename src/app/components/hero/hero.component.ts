import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PROFILE } from '../../data/portfolio';
import { ResumeService } from '../../services/resume.service';

@Component({
    selector: 'app-hero',
    imports: [AsyncPipe],
    templateUrl: './hero.component.html',
    styleUrl: './hero.component.css'
})
export class HeroComponent {
  readonly profile = PROFILE;
  readonly resume = inject(ResumeService);
}
