import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeadComponent } from '../../components/head-component/head-component';
import { SidebarComponent } from '../../components/sidebar-component/sidebar-component';

@Component({
  imports: [RouterOutlet, HeadComponent, SidebarComponent],
  selector: 'app-dashboard-layout',
  styleUrl: './dashboard-layout.css',
  templateUrl: './dashboard-layout.html',
})
export class DashboardLayout {
  isSidebarHidden = signal(
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  onToggleSidebar() {
    this.isSidebarHidden.update((hidden) => !hidden);
    console.log('layout toggle: ', this.isSidebarHidden());
  }
}
