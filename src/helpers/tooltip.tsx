import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export type TooltipPosition = "left" | "right" | "top" | "bottom";

export interface TooltipProps
    extends Omit<React.HTMLAttributes<HTMLElement>, keyof sharedBeerCSSProps>,
        Omit<sharedBeerCSSProps, "position"> {
    rich?: boolean;
    position?: TooltipPosition;
}

export const Tooltip = ({
    children,
    rich,
    position,
    ...props
}: TooltipProps) => {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        position,
    });

    const classes = ["tooltip", rich ? "max" : undefined, beerClassName]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={classes} {...restProps}>
            {children}
        </div>
    );
};

export default Tooltip;
