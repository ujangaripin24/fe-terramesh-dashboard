import { Component } from '@angular/core';
import { CardComponent } from '../../components/card-component/card-component';

@Component({
  imports: [CardComponent],
  selector: 'app-dashboard-page',
  styleUrl: './dashboard-page.css',
  templateUrl: './dashboard-page.html',
})
export class DashboardPage { }
