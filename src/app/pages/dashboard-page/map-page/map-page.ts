import { Component, effect, inject } from '@angular/core';
import { CardComponent } from '../../../components/card-component/card-component';
import { GisService } from '../../../services/gis.service';

@Component({
  imports: [CardComponent],
  selector: 'app-map-page',
  styleUrl: './map-page.css',
  templateUrl: './map-page.html',
})
export class MapPage {
  private readonly gisService = inject(GisService);

  protected readonly gisHealth = this.gisService.healthRes;

  constructor() {
    effect(() => {
      console.log("data gis health", this.gisHealth());
    })
  }

  ngOnInit(): void {
    this.gisService.fetchHealth().subscribe();
  }
}
