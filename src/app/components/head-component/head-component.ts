import { Component, inject, output, signal } from '@angular/core';
import { ButtonComponent } from '../button-component/button-component';
import { ModalComponent } from '../modal-component/modal-component';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [ButtonComponent, ModalComponent],
  selector: 'app-head-component',
  styleUrl: './head-component.css',
  templateUrl: './head-component.html',
})
export class HeadComponent {
  private readonly authService = inject(AuthService);

  protected readonly currentUser = this.authService.currentUser;
  isHiddenSidebar = signal(false);
  isHiddenProfile = signal(false);
  isHiddenConfirmExit = signal(false);
  toggleSidebar = output<void>();
  toggleProfile = output<void>();
  toggleCinfirmExit = output<void>();

  onToggleClick() {
    this.isHiddenSidebar.update((val) => !val);
    this.toggleSidebar.emit();
  }

  onProfileClick() {
    this.isHiddenProfile.update((val) => !val);
    this.toggleProfile.emit();
    console.log(this.isHiddenProfile())
  }

  onToggleExit() {
    this.isHiddenConfirmExit.update((val) => !val);
    this.toggleCinfirmExit.emit();
    console.log(this.isHiddenConfirmExit())
  }

  onConfirmLogout() {
    this.isHiddenConfirmExit.set(false);
    this.isHiddenProfile.set(false);
    this.authService.logout().subscribe();
  }

  constructor() { }
}
