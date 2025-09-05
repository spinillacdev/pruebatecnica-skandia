import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-goal-card',
  standalone: true,
  imports: [],
  templateUrl: './goal-card.component.html',
  styleUrl: './goal-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GoalCardComponent {
  title = 'Conocer mi sobrino';
  category = 'Bienestar';
  goalDate = 'Diciembre/2022';
  targetAmount = '$6.000.000';
  currentAmount = '$0';
}
