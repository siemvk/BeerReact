import React from "react";
import { size } from "../../types";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";

export interface InputProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    size?: size;
    output?: string;
    label?: string;
    invalid?: boolean;
    iconPrefix?: string;
    iconSuffix?: string;
    border?: boolean;
    fill?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
    {
        size,
        children,
        output,
        invalid,
        label,
        iconPrefix,
        iconSuffix,
        border = true,
        fill,
        beerSize,
        ...props
    },
    ref
) {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        beerSize: beerSize ?? size,
    });

    const classes = [
        "field",
        border ? "border" : undefined,
        fill ? "fill" : undefined,
        invalid ? "invalid" : undefined,
        label !== undefined && label !== "" ? "label" : undefined,
        iconPrefix ? "prefix" : undefined,
        iconSuffix ? "suffix" : undefined,
        beerClassName,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={classes}>
            {iconPrefix && <i>{iconPrefix}</i>}
            <input ref={ref} type="text" {...restProps} />
            {label && <label>{label}</label>}
            {output && <output className={invalid ? "invalid" : ""}>{output}</output>}
            {iconSuffix && <i>{iconSuffix}</i>}
        </div>
    );
});

export default Input;
