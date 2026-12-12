import React from "react";
import { DialogProvider } from "./dialog";
import { BeerThemeProvider, type ThemeColorSource, type ThemeMode } from "./theme";
import { ToastProvider } from "./toast";

export interface BeerProvidersProps {
    children: React.ReactNode;
    initialMode?: ThemeMode;
    initialColor?: ThemeColorSource;
}

const BeerProviders = ({
    children,
    initialMode,
    initialColor,
}: BeerProvidersProps) => {
    return (
        <BeerThemeProvider initialMode={initialMode} initialColor={initialColor}>
            <DialogProvider>
                <ToastProvider>{children}</ToastProvider>
            </DialogProvider>
        </BeerThemeProvider>
    );
};

export default BeerProviders;
