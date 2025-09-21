export interface AnalyticsConfig {
    provider: 'ga4' | 'none' | 'custom';
    gaMeasurementId?: string;
    customEndpoint?: string;
}
