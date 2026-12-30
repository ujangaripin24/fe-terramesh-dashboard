import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [],
  selector: 'app-splash-screen-component',
  styleUrl: './splash-screen-component.css',
  templateUrl: './splash-screen-component.html',
})
export class SplashScreenComponent {
  protected readonly authService = inject(AuthService);
}
