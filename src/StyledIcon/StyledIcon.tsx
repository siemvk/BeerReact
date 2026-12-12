import React, { type HTMLAttributes } from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export interface StyledIconProps
    extends Omit<HTMLAttributes<HTMLElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    icon: string;
    fill?: boolean;
}

export function StyledIcon({
    icon,
    fill = true,
    shape = "square",
    ...props
}: StyledIconProps) {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        shape,
    });
    const classNamesNav = [
        "center-align",
        "primary-container",
        "small-padding",
        "min",
        beerClassName,
    ]
        .filter(Boolean)
        .join(" ");

    const iconClassNames = ["extra", fill ? "fill" : undefined]
        .filter(Boolean)
        .join(" ");

    return (
        <nav className={classNamesNav} {...restProps}>
            <i className={iconClassNames}>{icon}</i>
        </nav>
    );
}

export default StyledIcon;
