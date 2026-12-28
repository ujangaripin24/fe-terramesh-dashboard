import { Component, input, output } from '@angular/core';
import { ButtonComponent } from '../button-component/button-component';

export type ModalSize = 'sm' | 'md' | 'lg' | 'full';

@Component({
  selector: 'modal-component',
  imports: [ButtonComponent],
  templateUrl: './modal-component.html',
  styleUrl: './modal-component.css',
})
export class ModalComponent {
  isOpen = input<boolean>(false);
  title = input<string>('Modal Title');
  size = input<ModalSize>('md');
  hasFooter = input<boolean>(true);

  closeModal = output<void>();

  onClose() {
    this.closeModal.emit();
  }
}
