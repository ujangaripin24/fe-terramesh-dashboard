import { Component, input, output } from '@angular/core';

export type ModalSize = 'sm' | 'md' | 'lg' | 'full';

@Component({
  selector: 'app-modal-component',
  imports: [],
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
