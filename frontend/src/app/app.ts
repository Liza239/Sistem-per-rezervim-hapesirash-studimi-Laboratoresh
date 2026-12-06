import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  standalone: true,
  template: `
    <main>
      <router-outlet>
        welcome to laboratoret
      </router-outlet>
    </main>
  `,
})
export class App {
  protected readonly title = signal('laboratoret');
}
