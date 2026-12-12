import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export interface ProgressProps
    extends Omit<React.ProgressHTMLAttributes<HTMLProgressElement>, keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    indeterminate?: boolean;
    wavy?: boolean;
    circle?: boolean;
    /** BeerCSS `.max` variant (fills parent container). */
    full?: boolean;
}

export const Progress = ({
    indeterminate,
    wavy,
    circle = false,
    full = false,
    ...props
}: ProgressProps) => {
    const isIndeterminate = indeterminate ?? props.value === undefined;
    const { beerClassName, restProps } = splitBeerProps(props);

    const classes = [
        isIndeterminate ? "indeterminate" : undefined,
        circle ? "circle" : undefined,
        wavy ? "wavy" : undefined,
        full ? "max" : undefined,
        beerClassName,
    ]
        .filter(Boolean)
        .join(" ") || undefined;

    return <progress className={classes} {...restProps} />;
};

export default Progress;
