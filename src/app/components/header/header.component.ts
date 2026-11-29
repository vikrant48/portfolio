import { Component, HostListener, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ResumeService } from '../../services/resume.service';

@Component({
    selector: 'app-header',
    imports: [RouterLink],
    templateUrl: './header.component.html',
    styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  readonly nav = [
    { label: 'Work', fragment: 'work' },
    { label: 'Projects', fragment: 'projects' },
    { label: 'Skills', fragment: 'skills' },
    { label: 'Contact', fragment: 'contact' },
  ];

  private readonly platformId = inject(PLATFORM_ID);
  private readonly resume = inject(ResumeService);
  resumeUrl = this.resume.fallback;
  menuOpen = false;
  scrolled = false;

  ngOnInit(): void {
    this.resume.url$.subscribe(url => (this.resumeUrl = url));
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (isPlatformBrowser(this.platformId)) this.scrolled = window.scrollY > 8;
  }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.menuOpen = false;
  }
}
