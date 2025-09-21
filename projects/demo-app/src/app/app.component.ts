import { Component, inject } from '@angular/core';
import { UiButtonComponent, AnalyticsService } from '../../../ui-kit/src/public-api';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UiButtonComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  private analytics = inject(AnalyticsService);
  constructor() { }
  onPress(kind: string) { this.analytics.event('ui_button_click', { kind }); }
}
