import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideTheme, provideAnalytics } from '../../../ui-kit/src/public-api';


export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter([]),
    provideTheme('assets/config/theme.config.json'),
    provideAnalytics('assets/config/analytics.config.json')
  ]
};
