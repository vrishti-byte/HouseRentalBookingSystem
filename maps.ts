import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { SafeUrlPipe } from '../../pipes/safe-url.pipe';

@Component({
  selector: 'app-maps',
  imports: [SafeUrlPipe],
  templateUrl: './maps.html',
  styleUrl: './maps.css'
})
export class MapsComponent implements OnChanges{
  @Input() location: string = '';
  mapUrl: string = '';

  ngOnChanges(changes: SimpleChanges) {
    if (changes['location'] && this.location) {
      this.mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(this.location)}&output=embed`;
    }
  }
}
