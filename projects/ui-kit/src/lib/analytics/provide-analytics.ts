import { APP_INITIALIZER, Provider } from '@angular/core';
import { AnalyticsService } from './analytics.service';
import { AnalyticsConfig } from './analytics.config';

function fetchJSON<T>(url: string): Promise<T> {
    return fetch(url, { cache: 'no-store' }).then(r => {
        if (!r.ok) throw new Error(`Config ${url} ${r.status}`);
        return r.json() as Promise<T>;
    });
}

export function provideAnalytics(configUrl = '/assets/config/analytics.config.json'): Provider[] {
    return [{
        provide: APP_INITIALIZER,
        multi: true,
        useFactory: (svc: AnalyticsService) => async () => {
            const cfg = await fetchJSON<AnalyticsConfig>(configUrl);
            svc.init(cfg);
        },
        deps: [AnalyticsService]
    }];
}
