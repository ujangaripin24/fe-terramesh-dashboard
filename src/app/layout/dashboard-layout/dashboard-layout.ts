import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeadComponent } from '../../components/head-component/head-component';
import { SidebarComponent } from '../../components/sidebar-component/sidebar-component';

@Component({
  imports: [RouterOutlet, HeadComponent, SidebarComponent],
  selector: 'app-dashboard-layout',
  styleUrl: './dashboard-layout.css',
  templateUrl: './dashboard-layout.html',
})
export class DashboardLayout { }
