import { Injectable } from '@angular/core';
import { AnalyticsConfig } from './analytics.config';

declare global { interface Window { dataLayer?: any[]; gtag?: (...args: any[]) => void; } }

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
    private cfg?: AnalyticsConfig;

    init(cfg: AnalyticsConfig) {
        this.cfg = cfg;
        if (cfg.provider === 'ga4' && cfg.gaMeasurementId) {
            // carga ligera de GA4
            const s = document.createElement('script');
            s.async = true;
            s.src = `https://www.googletagmanager.com/gtag/js?id=${cfg.gaMeasurementId}`;
            document.head.appendChild(s);
            window.dataLayer = window.dataLayer || [];
            window.gtag = function () { window.dataLayer!.push(arguments); };
            window.gtag('js', new Date());
            window.gtag('config', cfg.gaMeasurementId);
        }
    }

    event(name: string, params: Record<string, any> = {}) {
        if (!this.cfg || this.cfg.provider === 'none') return;
        if (this.cfg.provider === 'ga4' && window.gtag) {
            window.gtag('event', name, params);
        } else if (this.cfg.provider === 'custom' && this.cfg.customEndpoint) {
            // ejemplo básico
            fetch(this.cfg.customEndpoint, { method: 'POST', body: JSON.stringify({ name, params }) });
        }
    }
}
