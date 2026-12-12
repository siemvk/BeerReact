import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export interface ExpansionProps
    extends Omit<React.DetailsHTMLAttributes<HTMLDetailsElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    summary: React.ReactNode;
    summaryProps?: React.HTMLAttributes<HTMLElement>;
}

export const Expansion = React.forwardRef<HTMLDetailsElement, ExpansionProps>(function Expansion(
    { summary, summaryProps, children, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps(props);

    return (
        <details ref={ref} className={beerClassName} {...restProps}>
            <summary {...summaryProps}>{summary}</summary>
            {children}
        </details>
    );
});

export default Expansion;
