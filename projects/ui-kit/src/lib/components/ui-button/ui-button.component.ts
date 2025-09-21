import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
// IMPORT CORRECTO si el archivo está en projects/ui-kit/src/lib/button/...
import { bem } from '../../cdk/bem-modifier-builder';

type Variant = 'filled' | 'outlined' | 'text';
type Size = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ui-button',
  standalone: true,
  templateUrl: './ui-button.component.html',
  styleUrls: ['./ui-button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'class': 'ui-button',
    '[class.ui-button--filled]': 'variant === "filled"',
    '[class.ui-button--outlined]': 'variant === "outlined"',
    '[class.ui-button--text]': 'variant === "text"',
    '[class.ui-button--size-sm]': 'size === "sm"',
    '[class.ui-button--size-md]': 'size === "md"',
    '[class.ui-button--size-lg]': 'size === "lg"',
    '[class.ui-button--disabled]': 'disabled'
  }
})
export class UiButtonComponent {
  @Input() variant: Variant = 'filled';
  @Input() size: Size = 'md';
  @Input() disabled = false;

  @Output() pressed = new EventEmitter<MouseEvent>();

  onClick(e: MouseEvent) {
    if (!this.disabled) this.pressed.emit(e);
  }
}
