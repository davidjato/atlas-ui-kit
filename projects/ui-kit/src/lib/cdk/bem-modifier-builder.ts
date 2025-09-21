export function bem(block: string, element?: string, modifiers: Record<string, boolean | string | number> = {}) {
    const base = element ? `${block}__${element}` : block;
    const mods = Object.entries(modifiers)
        .filter(([_, v]) => v !== false && v !== undefined && v !== null)
        .map(([k, v]) => (v === true ? `${base}--${k}` : `${base}--${k}-${v}`));
    return [base, ...mods].join(' ');
}
