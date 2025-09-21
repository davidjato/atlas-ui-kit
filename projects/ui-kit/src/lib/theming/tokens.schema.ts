export type ColorTokens = {
    primary: string;
    primaryContrast: string;
    secondary: string;
    secondaryContrast: string;
    success: string;
    warning: string;
    danger: string;
    surface: string;
    text: string;
};

export type SpacingTokens = {
    xs: string; sm: string; md: string; lg: string; xl: string;
};

export type RadiiTokens = {
    sm: string; md: string; lg: string; pill: string;
};

export interface ThemeConfig {
    colors: ColorTokens;
    spacing: SpacingTokens;
    radii: RadiiTokens;
}
