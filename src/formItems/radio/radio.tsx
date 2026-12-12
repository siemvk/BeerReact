import React from "react";
import { size } from "../../types";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";

export interface RadioProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    size?: size;
    name?: string;
    value?: string;
    checked?: boolean;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(function Radio(
    { size, children, beerSize, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        beerSize: beerSize ?? size,
    });

    const classes = ["radio", beerClassName].filter(Boolean).join(" ");

    return (
        <label className={classes}>
            <input ref={ref} type="radio" {...restProps} />
            <span>{children || ""}</span>
        </label>
    );
});

export default Radio;
