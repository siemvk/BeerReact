import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ReactNode,
} from "react";
import materialDynamicColors from "material-dynamic-colors";

export type ThemeMode = "light" | "dark" | "auto";
export type ResolvedThemeMode = "light" | "dark";
export type ThemeColorSource =
    | string
    | File
    | Blob
    | Event
    | HTMLImageElement
    | Array<string>;

type ThemePalette = Record<string, string>;
type GeneratedTheme = {
    light: ThemePalette;
    dark: ThemePalette;
};

export interface BeerThemeContextType {
    mode: ThemeMode;
    resolvedMode: ResolvedThemeMode;
    setMode: (mode: ThemeMode) => void;
    toggleMode: () => void;
    setThemeColor: (source: ThemeColorSource) => Promise<void>;
    resetTheme: () => void;
}

const noopAsync = async () => {};

export const BeerThemeContext = createContext<BeerThemeContextType>({
    mode: "light",
    resolvedMode: "light",
    setMode: () => {},
    toggleMode: () => {},
    setThemeColor: noopAsync,
    resetTheme: () => {},
});

export const useBeerTheme = () => useContext(BeerThemeContext);

function toCssVarName(camelKey: string): string {
    return `--${camelKey.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, "$1-$2").toLowerCase()}`;
}

function getSystemMode(): ResolvedThemeMode {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
        return "dark";
    }
    return "light";
}

function applyPaletteToBody(palette: ThemePalette | null, appliedKeys: Set<string>) {
    if (typeof document === "undefined") return;
    const style = document.body.style;
    for (const key of appliedKeys) {
        style.removeProperty(key);
    }
    appliedKeys.clear();
    if (!palette) return;
    for (const [key, value] of Object.entries(palette)) {
        const cssVar = toCssVarName(key);
        style.setProperty(cssVar, value);
        appliedKeys.add(cssVar);
    }
}

export interface BeerThemeProviderProps {
    children: ReactNode;
    initialMode?: ThemeMode;
    initialColor?: ThemeColorSource;
}

export const BeerThemeProvider = ({
    children,
    initialMode,
    initialColor,
}: BeerThemeProviderProps) => {
    const [mode, setModeState] = useState<ThemeMode>(() => {
        if (initialMode) return initialMode;
        if (typeof document !== "undefined" && document.body.classList.contains("dark")) {
            return "dark";
        }
        return "light";
    });
    const [systemMode, setSystemMode] = useState<ResolvedThemeMode>(getSystemMode);
    const themeRef = useRef<GeneratedTheme | null>(null);
    const appliedKeysRef = useRef<Set<string>>(new Set());

    useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return;
        const mql = window.matchMedia("(prefers-color-scheme: dark)");
        const onChange = (e: MediaQueryListEvent) => {
            setSystemMode(e.matches ? "dark" : "light");
        };
        mql.addEventListener("change", onChange);
        return () => mql.removeEventListener("change", onChange);
    }, []);

    const resolvedMode: ResolvedThemeMode = mode === "auto" ? systemMode : mode;

    useEffect(() => {
        if (typeof document === "undefined") return;
        if (initialMode !== undefined || document.body.classList.contains("light") || document.body.classList.contains("dark") || mode !== "light") {
            document.body.classList.remove("light", "dark");
            document.body.classList.add(resolvedMode);
        }
        if (themeRef.current) {
            applyPaletteToBody(themeRef.current[resolvedMode], appliedKeysRef.current);
        }
    }, [resolvedMode, initialMode, mode]);

    const setMode = useCallback((nextMode: ThemeMode) => {
        setModeState(nextMode);
        if (typeof document !== "undefined") {
            const nextResolved = nextMode === "auto" ? getSystemMode() : nextMode;
            document.body.classList.remove("light", "dark");
            document.body.classList.add(nextResolved);
            if (themeRef.current) {
                applyPaletteToBody(themeRef.current[nextResolved], appliedKeysRef.current);
            }
        }
    }, []);

    const toggleMode = useCallback(() => {
        setMode(resolvedMode === "dark" ? "light" : "dark");
    }, [resolvedMode, setMode]);

    const setThemeColor = useCallback(
        async (source: ThemeColorSource) => {
            const generated = (await materialDynamicColors(source)) as unknown as GeneratedTheme;
            themeRef.current = generated;
            applyPaletteToBody(generated[resolvedMode], appliedKeysRef.current);
        },
        [resolvedMode]
    );

    const resetTheme = useCallback(() => {
        themeRef.current = null;
        applyPaletteToBody(null, appliedKeysRef.current);
    }, []);

    useEffect(() => {
        if (initialColor !== undefined) {
            void setThemeColor(initialColor);
        }
    }, [initialColor, setThemeColor]);

    const value = useMemo(
        () => ({
            mode,
            resolvedMode,
            setMode,
            toggleMode,
            setThemeColor,
            resetTheme,
        }),
        [mode, resolvedMode, setMode, toggleMode, setThemeColor, resetTheme]
    );

    return <BeerThemeContext.Provider value={value}>{children}</BeerThemeContext.Provider>;
};
