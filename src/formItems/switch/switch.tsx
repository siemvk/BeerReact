import React from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";

export interface SwitchProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    icon?: string;
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(function Switch(
    { icon = undefined, children, ...props },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps(props);
    const classes = ["switch", icon !== undefined ? "icon" : undefined, beerClassName]
        .filter(Boolean)
        .join(" ");

    return (
        <label className={classes}>
            <input ref={ref} type="checkbox" {...restProps} />
            <span>
                <i>{icon}</i>
            </span>
        </label>
    );
});

export default Switch;
