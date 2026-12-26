import { Component, output } from '@angular/core';
import { ButtonComponent } from '../button-component/button-component';

@Component({
  imports: [ButtonComponent],
  selector: 'app-head-component',
  styleUrl: './head-component.css',
  templateUrl: './head-component.html',
})
export class HeadComponent {
  toggleSidebar = output<void>();

  hiddenSidebar() {
    this.toggleSidebar.emit();
  }
}
