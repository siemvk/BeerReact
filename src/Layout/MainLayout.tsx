import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export interface MainLayoutProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {}

export const MainLayout = React.forwardRef<HTMLDivElement, MainLayoutProps>(function MainLayout(
    { children, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps(props);
    return (
        <div ref={ref} className={beerClassName} {...restProps}>
            {children}
        </div>
    );
});

export interface MainProps
    extends Omit<React.HTMLAttributes<HTMLElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    responsive?: boolean;
}

export const Main = React.forwardRef<HTMLElement, MainProps>(function Main(
    { responsive = true, width, children, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        width: width ?? (responsive ? "responsive" : undefined),
    });
    return (
        <main ref={ref} className={beerClassName} {...restProps}>
            {children}
        </main>
    );
});

export interface HeaderProps
    extends Omit<React.HTMLAttributes<HTMLElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    fixed?: boolean;
    min?: boolean;
}

export const Header = React.forwardRef<HTMLElement, HeaderProps>(function Header(
    { fixed, min, positioning, children, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        positioning: positioning ?? (fixed ? "fixed" : undefined),
    });
    const classes = [min ? "min" : undefined, beerClassName].filter(Boolean).join(" ") || undefined;

    return (
        <header ref={ref} className={classes} {...restProps}>
            {children}
        </header>
    );
});

export interface FooterProps
    extends Omit<React.HTMLAttributes<HTMLElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    fixed?: boolean;
    min?: boolean;
}

export const Footer = React.forwardRef<HTMLElement, FooterProps>(function Footer(
    { fixed, min, positioning, children, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        positioning: positioning ?? (fixed ? "fixed" : undefined),
    });
    const classes = [min ? "min" : undefined, beerClassName].filter(Boolean).join(" ") || undefined;

    return (
        <footer ref={ref} className={classes} {...restProps}>
            {children}
        </footer>
    );
});

export default MainLayout;
