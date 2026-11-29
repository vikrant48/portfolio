import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable, map, of, shareReplay } from 'rxjs';
import { ConfigService } from './config.service';
import { PROFILE } from '../data/portfolio';

/** Resume link: the server's RESUME_URL in the browser, the known Drive link at prerender time. */
@Injectable({ providedIn: 'root' })
export class ResumeService {
  readonly fallback = PROFILE.resumeFallback;

  readonly url$: Observable<string> = isPlatformBrowser(inject(PLATFORM_ID))
    ? inject(ConfigService).getConfig().pipe(map(c => c?.resumeUrl || this.fallback), shareReplay(1))
    : of(this.fallback);
}
