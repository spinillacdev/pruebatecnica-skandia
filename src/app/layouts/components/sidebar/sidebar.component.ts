import { ChangeDetectionStrategy, Component, Input, Output, EventEmitter, signal } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  @Input() isCollapsed = true;
  @Output() closeRequested = new EventEmitter<void>();

  isHovered = signal(false);

  onMouseEnter(): void {
    this.isHovered.set(true);
  }

  onMouseLeave(): void {
    this.isHovered.set(false);
    if (!this.isCollapsed) {
      this.closeSidebar();
    }
  }

  closeSidebar(): void {
    this.isHovered.set(false);
    this.closeRequested.emit();
  }

  get isExpanded(): boolean {
    if (this.isCollapsed) {
      return this.isHovered();
    }
    return this.isHovered() || !this.isCollapsed;
  }
}
