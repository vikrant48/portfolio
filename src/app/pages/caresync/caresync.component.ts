import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CASE } from '../../data/caresync';
import { PROFILE } from '../../data/portfolio';
import { SeoService } from '../../services/seo.service';

@Component({
    selector: 'app-caresync',
    imports: [RouterLink],
    templateUrl: './caresync.component.html',
    styleUrl: './caresync.component.css'
})
export class CaresyncComponent implements OnInit {
  readonly c = CASE;
  readonly email = PROFILE.email;
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.set({
      title: 'CareSync case study · Vikrant Chauhan',
      description:
        'How CareSync lets patients book a doctor with one chat message: a 17-tool agent with human confirmation, ' +
        'two-layer emergency triage, eval and red-team suites, and the engineering behind it.',
      path: '/caresync',
    });
  }
}
