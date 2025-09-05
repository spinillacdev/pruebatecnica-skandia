import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [],
  template: `
    <button
      class="cursor-pointer bg-gray-300 text-sm text-gray-600 font-bold py-2 px-6 rounded-full uppercase hover:bg-[#00C83C] hover:text-white transition-colors duration-200"
    >
      {{ text }}
    </button>
  `,
  styleUrl: './button.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  @Input({ required: true }) text!: string;
}
