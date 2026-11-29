import { Component, HostListener, OnInit } from '@angular/core';
import { ConfigService } from '../../services/config.service';
import { PROFILE } from '../../data/portfolio';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  readonly profile = PROFILE;
  readonly nav = [
    { label: 'Work', href: '#work' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  resumeUrl = PROFILE.resumeFallback;
  menuOpen = false;
  scrolled = false;

  constructor(private configService: ConfigService) {}

  ngOnInit(): void {
    this.configService.getConfig().subscribe(config => {
      if (config?.resumeUrl) this.resumeUrl = config.resumeUrl;
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 8;
  }

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.menuOpen = false;
  }
}
