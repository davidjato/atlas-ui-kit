// projects/ui-kit/src/lib/theming/provide-theme.ts
import { APP_INITIALIZER, Provider } from '@angular/core';
import { ThemeLoaderService } from './theme-loader.service';
import { ThemeConfig } from './tokens.schema';

function toUrl(path: string) {
    // Si es absoluta (http/https) la deja igual; si no, la resuelve con baseURI
    return /^https?:\/\//.test(path) ? path : new URL(path, document.baseURI).toString();
}
function fetchJSON<T>(path: string): Promise<T> {
    return fetch(toUrl(path), { cache: 'no-store' }).then(r => {
        if (!r.ok) throw new Error(`Config ${path} ${r.status}`);
        return r.json() as Promise<T>;
    });
}

export function provideTheme(configUrl = 'assets/config/theme.config.json'): Provider[] {
    return [{
        provide: APP_INITIALIZER,
        multi: true,
        useFactory: (loader: ThemeLoaderService) => async () => {
            const theme = await fetchJSON<ThemeConfig>(configUrl);
            loader.applyTheme(theme);
        },
        deps: [ThemeLoaderService]
    }];
}
