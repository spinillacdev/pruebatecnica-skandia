import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { SidebarComponent } from '../components/sidebar/sidebar.component';
import { HeaderComponent } from '../components/header/header.component';
import { FooterComponent } from '../components/footer/footer.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [HeaderComponent, SidebarComponent, FooterComponent, RouterOutlet],
  template: `
    <div class="h-screen bg-gray-50">
      <app-header #header></app-header>
      <app-sidebar
        [isCollapsed]="header.isSidebarCollapsed()"
        (closeRequested)="header.closeSidebar()">
      </app-sidebar>

        <div class="h-[calc(100vh-4rem)] flex flex-col transition-all duration-300 ease-in-out ml-16 pt-16">
        <div>
          <router-outlet></router-outlet>
        </div>

        <app-footer></app-footer>
      </div>
    </div>
  `,
  styleUrl: './main-layout.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayoutComponent {}
