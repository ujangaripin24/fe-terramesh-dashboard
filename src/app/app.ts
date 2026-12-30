import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SplashScreenComponent } from './components/splash-screen-component/splash-screen-component';

@Component({
  imports: [RouterOutlet, SplashScreenComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('fe-terramesh-dashboard');
}
