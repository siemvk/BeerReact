import React from "react";
import { size } from "../../types";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";

export interface CheckboxProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    size?: size;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
    { size, children, beerSize, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        beerSize: beerSize ?? size,
    });

    const classes = ["checkbox", beerClassName].filter(Boolean).join(" ");

    return (
        <label className={classes}>
            <input ref={ref} type="checkbox" {...restProps} />
            <span>{children || ""}</span>
        </label>
    );
});

export default Checkbox;
