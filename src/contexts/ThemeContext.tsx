import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type ThemeMode = 'light' | 'graphite' | 'oled';
export type AccentId = 'crimson' | 'purple' | 'indigo' | 'sky' | 'teal' | 'green' | 'amber';
export type GlassLook = 'crystal' | 'frosted' | 'solid';
export type TextScale = 'sm' | 'md' | 'lg' | 'xl';
export type FontChoice = 'quicksand' | 'system' | 'serif';

export const THEME_MODES: readonly ThemeMode[] = ['light', 'graphite', 'oled'];
export const themeNames: Record<ThemeMode, string> = {
  light: 'Opentune Light',
  graphite: 'Opentune Graphite',
  oled: 'Opentune OLED',
};
const themeColors: Record<ThemeMode, string> = {
  light: '#F4F2F4',
  graphite: '#1E1C1E',
  oled: '#000000',
};
const nextTheme: Record<ThemeMode, ThemeMode> = {
  light: 'graphite',
  graphite: 'oled',
  oled: 'light',
};

export interface AccentSpec {
  id: AccentId;
  name: string;
  swatch: string;
  lightInk: string;
  darkInk: string;
  softLight: string;
  softDark: string;
}

export const ACCENT_SPECS: readonly AccentSpec[] = [
  { id: 'crimson', name: 'Crimson', swatch: '#E53935', lightInk: '#D33431', darkInk: '#E8514D', softLight: 'rgba(229, 57, 53, 0.12)', softDark: 'rgba(232, 81, 77, 0.20)' },
  { id: 'purple', name: 'Purple', swatch: '#8E24AA', lightInk: '#7B1FA2', darkInk: '#C47FE0', softLight: 'rgba(142, 36, 170, 0.12)', softDark: 'rgba(196, 127, 224, 0.20)' },
  { id: 'indigo', name: 'Indigo', swatch: '#3949AB', lightInk: '#3949AB', darkInk: '#8C9EFF', softLight: 'rgba(57, 73, 171, 0.12)', softDark: 'rgba(140, 158, 255, 0.20)' },
  { id: 'sky', name: 'Sky', swatch: '#039BE5', lightInk: '#0277BD', darkInk: '#4FC3F7', softLight: 'rgba(3, 155, 229, 0.12)', softDark: 'rgba(79, 195, 247, 0.20)' },
  { id: 'teal', name: 'Teal', swatch: '#00897B', lightInk: '#00796B', darkInk: '#4DB6AC', softLight: 'rgba(0, 137, 123, 0.12)', softDark: 'rgba(77, 182, 172, 0.20)' },
  { id: 'green', name: 'Green', swatch: '#43A047', lightInk: '#2E7D32', darkInk: '#66BB6A', softLight: 'rgba(67, 160, 71, 0.12)', softDark: 'rgba(102, 187, 106, 0.20)' },
  { id: 'amber', name: 'Amber', swatch: '#FF6F00', lightInk: '#C84B00', darkInk: '#FFB74D', softLight: 'rgba(255, 111, 0, 0.12)', softDark: 'rgba(255, 183, 77, 0.20)' },
];

export const GLASS_LOOKS: ReadonlyArray<{ id: GlassLook; label: string; lightAlpha: string; darkAlpha: string; blur: string }> = [
  { id: 'crystal', label: 'Crystal', lightAlpha: '56%', darkAlpha: '48%', blur: '22px' },
  { id: 'frosted', label: 'Frosted', lightAlpha: '74%', darkAlpha: '66%', blur: '18px' },
  { id: 'solid', label: 'Solid', lightAlpha: '94%', darkAlpha: '92%', blur: '6px' },
];

export const TEXT_SCALES: ReadonlyArray<{ id: TextScale; label: string; rem: string }> = [
  { id: 'sm', label: 'Small', rem: '14.5px' },
  { id: 'md', label: 'Default', rem: '16px' },
  { id: 'lg', label: 'Large', rem: '17.5px' },
  { id: 'xl', label: 'XL', rem: '19px' },
];

export const FONT_CHOICES: ReadonlyArray<{ id: FontChoice; label: string; css: string }> = [
  { id: 'quicksand', label: 'Quicksand', css: 'Quicksand, system-ui, sans-serif' },
  { id: 'system', label: 'System', css: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif' },
  { id: 'serif', label: 'Serif', css: 'Georgia, Cambria, "Times New Roman", serif' },
];

interface ThemeContextValue {
  theme: ThemeMode;
  next: ThemeMode;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  accent: AccentId;
  setAccent: (accent: AccentId) => void;
  glassLook: GlassLook;
  setGlassLook: (look: GlassLook) => void;
  textScale: TextScale;
  setTextScale: (scale: TextScale) => void;
  fontChoice: FontChoice;
  setFontChoice: (font: FontChoice) => void;
  reduceAnimations: boolean;
  setReduceAnimations: (reduce: boolean) => void;
  defaultActiveRecall: boolean;
  setDefaultActiveRecall: (enabled: boolean) => void;
  resetAppearance: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);
const THEME_STORAGE_KEY = 'air_portal_theme_v1';
const APPEARANCE_KEY = 'air_portal_appearance_v1';

interface SavedAppearance {
  accent?: AccentId;
  glassLook?: GlassLook;
  textScale?: TextScale;
  fontChoice?: FontChoice;
  reduceAnimations?: boolean;
  defaultActiveRecall?: boolean;
}

function readSavedTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'graphite' || saved === 'oled' || saved === 'light') return saved;
    if (saved === 'dark') return 'graphite';
    return 'light';
  } catch {
    return 'light';
  }
}

function readSavedAppearance(): SavedAppearance {
  try {
    const raw = localStorage.getItem(APPEARANCE_KEY);
    return raw ? (JSON.parse(raw) as SavedAppearance) : {};
  } catch {
    return {};
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(readSavedTheme);
  const initialPrefs = useMemo(readSavedAppearance, []);
  const [accent, setAccent] = useState<AccentId>(initialPrefs.accent ?? 'crimson');
  const [glassLook, setGlassLook] = useState<GlassLook>(initialPrefs.glassLook ?? 'frosted');
  const [textScale, setTextScale] = useState<TextScale>(initialPrefs.textScale ?? 'md');
  const [fontChoice, setFontChoice] = useState<FontChoice>(initialPrefs.fontChoice ?? 'quicksand');
  const [reduceAnimations, setReduceAnimations] = useState<boolean>(
    Boolean(initialPrefs.reduceAnimations),
  );
  const [defaultActiveRecall, setDefaultActiveRecall] = useState<boolean>(
    Boolean(initialPrefs.defaultActiveRecall),
  );

  const isDark = theme === 'graphite' || theme === 'oled';

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.accent = accent;
    root.dataset.glass = glassLook;
    root.dataset.reduceMotion = reduceAnimations ? 'true' : 'false';
    root.classList.toggle('dark', isDark);

    const spec = ACCENT_SPECS.find((a) => a.id === accent) ?? ACCENT_SPECS[0];
    const accentHex = isDark ? spec.darkInk : spec.lightInk;
    const accentSoft = isDark ? spec.softDark : spec.softLight;
    const lookSpec = GLASS_LOOKS.find((g) => g.id === glassLook) ?? GLASS_LOOKS[1];
    const scaleSpec = TEXT_SCALES.find((s) => s.id === textScale) ?? TEXT_SCALES[1];
    const fontSpec = FONT_CHOICES.find((f) => f.id === fontChoice) ?? FONT_CHOICES[0];

    root.style.setProperty('--accent-primary', accentHex);
    root.style.setProperty('--accent-soft', accentSoft);
    root.style.setProperty('--cta-bg', accentHex);
    root.style.setProperty('--cta-fg', '#ffffff');
    root.style.setProperty('--accent-fg', '#ffffff');
    root.style.setProperty('--glass-opacity', isDark ? lookSpec.darkAlpha : lookSpec.lightAlpha);
    root.style.setProperty('--glass-blur', lookSpec.blur);
    root.style.setProperty('--font-ui', fontSpec.css);
    root.style.fontSize = scaleSpec.rem;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', themeColors[theme]);
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
      localStorage.setItem(
        APPEARANCE_KEY,
        JSON.stringify({
          accent,
          glassLook,
          textScale,
          fontChoice,
          reduceAnimations,
          defaultActiveRecall,
        }),
      );
    } catch {
      // ignore
    }
  }, [theme, isDark, accent, glassLook, textScale, fontChoice, reduceAnimations, defaultActiveRecall]);

  const setTheme = (next: ThemeMode) => setThemeState(next);
  const toggleTheme = () => setThemeState((prev) => nextTheme[prev]);
  const resetAppearance = () => {
    setThemeState('light');
    setAccent('crimson');
    setGlassLook('frosted');
    setTextScale('md');
    setFontChoice('quicksand');
    setReduceAnimations(false);
    setDefaultActiveRecall(false);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        next: nextTheme[theme],
        isDark,
        toggleTheme,
        setTheme,
        accent,
        setAccent,
        glassLook,
        setGlassLook,
        textScale,
        setTextScale,
        fontChoice,
        setFontChoice,
        reduceAnimations,
        setReduceAnimations,
        defaultActiveRecall,
        setDefaultActiveRecall,
        resetAppearance,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
