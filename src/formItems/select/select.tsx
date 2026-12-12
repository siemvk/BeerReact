import React from "react";
import { size } from "../../types";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";

export interface SelectProps
    extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size" | keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    size?: size;
    output?: string;
    label?: string;
    invalid?: boolean;
    customIconSuffix?: string;
    border?: boolean;
    fill?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(
    {
        size,
        children,
        output,
        invalid,
        label,
        customIconSuffix,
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
        "suffix",
        border ? "border" : undefined,
        fill ? "fill" : undefined,
        invalid ? "invalid" : undefined,
        label !== undefined && label !== "" ? "label" : undefined,
        beerClassName,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={classes}>
            <select ref={ref} {...restProps}>
                {children}
            </select>
            {label && <label>{label}</label>}
            {output && <output className={invalid ? "invalid" : ""}>{output}</output>}
            {customIconSuffix ? <i>{customIconSuffix}</i> : <i>arrow_drop_down</i>}
        </div>
    );
});

export default Select;
