import { Injectable } from '@angular/core';
import { ThemeConfig } from './tokens.schema';

@Injectable({ providedIn: 'root' })
export class ThemeLoaderService {
    applyTheme(cfg: ThemeConfig) {
        const root = document.documentElement;
        const set = (k: string, v: string) => root.style.setProperty(k, v);

        // colores
        Object.entries(cfg.colors).forEach(([k, v]) => set(`--ui-color-${k}`, v));
        // spacing
        Object.entries(cfg.spacing).forEach(([k, v]) => set(`--ui-space-${k}`, v));
        // radii
        Object.entries(cfg.radii).forEach(([k, v]) => set(`--ui-radius-${k}`, v));
    }
}
