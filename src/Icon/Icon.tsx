import React from "react";
import { size } from "../types";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export interface IconProps
    extends Omit<React.HTMLAttributes<HTMLElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    name?: string;
    icon?: string;
    size?: "tiny" | size;
    fill?: boolean;
}

export const Icon = React.forwardRef<HTMLElement, IconProps>(function Icon(
    { name, icon, size, fill = false, beerSize, children, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        beerSize: beerSize ?? size,
    });

    const classes = [fill ? "fill" : undefined, beerClassName]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
        <i ref={ref} className={classes} {...restProps}>
            {name ?? icon}
            {children}
        </i>
    );
});

export default Icon;
