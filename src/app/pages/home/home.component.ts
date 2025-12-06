import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  features = [
    {
      icon: 'code',
      title: 'Modern Angular',
      description: 'Built with Angular 17+ using standalone components and latest features'
    },
    {
      icon: 'speed',
      title: 'Fast & Efficient',
      description: 'Optimized with esbuild for lightning-fast development and builds'
    },
    {
      icon: 'palette',
      title: 'Material Design 3',
      description: 'Beautiful UI with Angular Material components'
    },
    {
      icon: 'responsive',
      title: 'Fully Responsive',
      description: 'Seamless experience across all devices and screen sizes'
    }
  ];

  technologies = [
    { name: 'Angular', version: '17.3', color: '#dd0031' },
    { name: 'TypeScript', version: '5.4', color: '#3178c6' },
    { name: 'Material', version: '17.3', color: '#3f51b5' },
    { name: 'RxJS', version: '7.8', color: '#b7178c' }
  ];
}
