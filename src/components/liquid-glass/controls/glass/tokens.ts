export type GlassThemeName = 'light' | 'dark';

export interface GlassTokens {
  surface: string;
  track: string;
  accent: string;
  accentDeep: string;
  frostCenter: string;
  frostEdge: string;
  text: string;
  textMuted: string;
  well: string;
}

export const glassTokens: Record<GlassThemeName, GlassTokens> = {
  light: {
    surface: '#FFFFFF',
    track: '#E8E6E9',
    accent: '#D33431',
    accentDeep: '#9E1D1B',
    frostCenter: '#FFFFFF',
    frostEdge: '#F4F2F4',
    text: '#1D1D1F',
    textMuted: '#6E6E73',
    well: '#E8E6E9',
  },
  dark: {
    surface: '#252325',
    track: '#3A373A',
    accent: '#E8514D',
    accentDeep: '#FF8A80',
    frostCenter: '#2E2B2E',
    frostEdge: '#1E1C1E',
    text: '#F5F5F7',
    textMuted: '#A1A1A6',
    well: '#1E1C1E',
  },
};

export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map(c => c + c).join('')
    : clean;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
