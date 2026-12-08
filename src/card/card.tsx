import React, { ButtonHTMLAttributes, ReactNode, useState } from "react";
import { align, padding, rounding, size } from "../types";
import { Button, ButtonProps } from "../Button/Button";
import { SplitButton } from "../ButtonSplit/ButtonSplit";

export interface CardProps extends ButtonHTMLAttributes<HTMLDivElement> {
    align?: align,
    rounding?: rounding,
    padding?: padding,
    color?: "fill" | "primary-container" | "secondary-container" | "tertiary-container" | "default",
    size?: size,
    elevate?: "elevate" | "no-elevate" | "small-elevate" | "medium-elevate" | "large-elevate" // TODO: ik wil eigenlijk alle types in een bestand zetten en aan elke component alle die ze supporten toevoegen, dit zou takken lang duren maar de classnames.ts voor altijd verslaan
}

export const Card = ({
    children,
    align,
    className,
    rounding,
    padding,
    color,
    size,
    elevate = "no-elevate",
    ...props
}: CardProps) => {
    const classes = [rounding, size, padding, elevate, align, color, className].filter(Boolean).join(" ");

    return (
        <article className={classes} {...props}>
            {children}
        </article>
    );
};

