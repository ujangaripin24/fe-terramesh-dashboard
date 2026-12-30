import { Component, effect, inject } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { CardComponent } from '../../../components/card-component/card-component';

@Component({
  imports: [CardComponent],
  selector: 'app-profile-page',
  styleUrl: './profile-page.css',
  templateUrl: './profile-page.html',
})
export class ProfilePage {
  private readonly authService = inject(AuthService);

  protected readonly profileData = this.authService.currentUser;

  constructor() {
    effect(() => {
      console.log("data profile: ", this.profileData())
    })
  }
}
