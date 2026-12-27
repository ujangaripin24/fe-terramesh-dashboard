import { Component, output, signal } from '@angular/core';
import { ButtonComponent } from '../button-component/button-component';

@Component({
  imports: [ButtonComponent],
  selector: 'app-head-component',
  styleUrl: './head-component.css',
  templateUrl: './head-component.html',
})
export class HeadComponent {
  isHiddenSidebar = signal(false);
  isHiddenProfile = signal(false);
  toggleSidebar = output<void>();
  toggleProfile = output<void>();

  onToggleClick() {
    this.isHiddenSidebar.update((val) => !val);
    this.toggleSidebar.emit();
  }

  onProfileClick() {
    this.isHiddenProfile.update((val) => !val);
    this.toggleProfile.emit();
    console.log(this.isHiddenProfile())
  }

  constructor() { }
}
