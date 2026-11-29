import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { PROFILE } from '../../data/portfolio';

interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
}

@Component({
  selector: 'app-coding-profile',
  templateUrl: './coding-profile.component.html',
  styleUrl: './coding-profile.component.css'
})
export class CodingProfileComponent implements OnInit {
  readonly profile = PROFILE;

  // Last known numbers, shown until (or instead of) the live fetch.
  leetcode: LeetCodeStats = { totalSolved: 565, easySolved: 301, mediumSolved: 239, hardSolved: 25 };
  repos: number | null = null;

  private readonly platformId = inject(PLATFORM_ID);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Prerendered HTML carries the last known numbers; live ones are fetched in the browser.
    if (!isPlatformBrowser(this.platformId)) return;

    this.http.get<any>('https://leetcode-api-faisalshohag.vercel.app/vikrantlee').subscribe({
      next: d => {
        if (d?.totalSolved) {
          this.leetcode = {
            totalSolved: d.totalSolved,
            easySolved: d.easySolved ?? 0,
            mediumSolved: d.mediumSolved ?? 0,
            hardSolved: d.hardSolved ?? 0,
          };
        }
      },
      error: () => {},
    });

    this.http.get<any>('https://api.github.com/users/vikrant48').subscribe({
      next: d => (this.repos = d?.public_repos ?? null),
      error: () => {},
    });
  }

  share(n: number): number {
    return this.leetcode.totalSolved ? (n / this.leetcode.totalSolved) * 100 : 0;
  }
}
