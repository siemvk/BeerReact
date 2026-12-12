import React from "react";
import { size } from "../../types";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";

export interface TextareaProps
    extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, keyof sharedBeerCSSProps>,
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

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
    {
        size,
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
            <textarea ref={ref} {...restProps} />
            {label && <label>{label}</label>}
            {output && <output className={invalid ? "invalid" : ""}>{output}</output>}
            {iconSuffix && <i>{iconSuffix}</i>}
        </div>
    );
});

export default Textarea;
