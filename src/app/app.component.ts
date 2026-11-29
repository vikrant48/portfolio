import { Component } from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { AiChatComponent } from './components/ai-chat/ai-chat.component';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, RouterLink, HeaderComponent, AiChatComponent],
    templateUrl: './app.component.html'
})
export class AppComponent {
  readonly year = new Date().getFullYear();

  constructor(scroller: ViewportScroller) {
    // Keep anchored sections clear of the fixed 64px header.
    scroller.setOffset([0, 80]);
  }
}
