import { Component, effect, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';

@Component({
  imports: [FaIconComponent, RouterLink, RouterLinkActive],
  selector: 'app-sidebar-component',
  styleUrl: './sidebar-component.css',
  templateUrl: './sidebar-component.html',
  host: {
    '[class.sidebar-hidden]': 'isHidden()',
  },
})
export class SidebarComponent {
  isHidden = input<boolean>(false);


  constructor() {
    effect(() => {
      console.log('sidebar state : ', this.isHidden());
    })
  }
}
