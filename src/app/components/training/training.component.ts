import { Component } from '@angular/core';
import { TRAINING_VIDEOS } from '../../data/portfolio-content';

@Component({
  selector: 'app-training',
  standalone: true,
  templateUrl: './training.component.html',
  styleUrl: './training.component.scss'
})
export class TrainingComponent {
  videos = TRAINING_VIDEOS;
}
