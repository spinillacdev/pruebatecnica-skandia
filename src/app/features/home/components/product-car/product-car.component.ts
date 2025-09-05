import { ChangeDetectionStrategy, Component, Input, Output, EventEmitter } from '@angular/core';
import { CurrencyFormatPipe } from '../../../../shared/pipes/currency-format.pipe';

@Component({
  selector: 'app-product-car',
  standalone: true,
  imports: [CurrencyFormatPipe],
  templateUrl: './product-car.component.html',
  styleUrl: './product-car.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCarComponent {
  @Input({ required: true }) nameProduct!: string;
  @Input({ required: true }) numberProduct!: number;
  @Input({ required: true }) balanceProduct!: number;
  @Input({ required: true }) detaildProduct!: string;
  @Input() isSelected: boolean = false;
  @Input() logo: string = "assets/icons/happy.svg";
  @Input() isLastItem: boolean = false;
  @Input() borderColor: string = 'red-500';

  @Output() selectionChange = new EventEmitter<boolean>();

  onSelectionChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.isSelected = target.checked;
    this.selectionChange.emit(this.isSelected);
  }

  getBorderColor(): string {
    const colorMap: { [key: string]: string } = {
      'amber-500': '#A4D071',
      'blue-500': '#A5D7E1',
      'green-500': '#63AABC',
      'yellow-500': '#FECD72',
      'purple-500': '#FF9460'
    };

    return colorMap[this.borderColor] || '#ef4444'; // Default to red-500
  }
}
