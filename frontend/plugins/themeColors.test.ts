import { describe, expect, it } from 'vitest';
import { applyThemeColors } from './themeColors.ts';

// [Claude Code · 2026-12-04] El build escribe los colores con transparencia como oklab: si no se traducen, la web publicada no se ve como la local.
describe('colores por tema en el CSS compilado', () => {
  it('traduce un color con transparencia en oklab igual que en hex', () => {
    const out = applyThemeColors('.a{border-color:oklab(68.4687% -.0798356 -.124464/.4)}');
    expect(out).toContain('.a{border-color:color-mix(in srgb, var(--c-line-0ea5e9, #0ea5e9) 40%, transparent)}');
  });
});
