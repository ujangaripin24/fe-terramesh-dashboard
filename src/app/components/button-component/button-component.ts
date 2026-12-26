import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export type ButtonColor = 'primary' | 'success' | 'danger';
export type ButtonSize = 's' | 'm' | 'x';

@Component({
  imports: [CommonModule],
  selector: 'button-component',
  styleUrl: './button-component.css',
  templateUrl: './button-component.html',
})
export class ButtonComponent {
  @Input() color: ButtonColor = 'primary'
  @Input() size: ButtonSize = 'm'
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
}
