import { Component, effect, inject } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { CardComponent } from '../../../components/card-component/card-component';
import { UserService } from '../../../services/user.service';

@Component({
  imports: [CardComponent],
  selector: 'app-profile-page',
  styleUrl: './profile-page.css',
  templateUrl: './profile-page.html',
})
export class ProfilePage {
  private readonly authService = inject(AuthService);
  private readonly userService = inject(UserService);

  protected readonly profileData = this.authService.currentUser;
  protected readonly userHealth = this.userService.healthRes;

  constructor() {
    effect(() => {
      console.log("data profile: ", this.profileData())
    })
    effect(() => {
      console.log("data user health: ", this.userHealth())
    })
  }

  ngOnInit(): void {
    this.userService.fetchHealth().subscribe({
      error: (err) => console.error(err),
    })
  }
}
