import React from "react";
import TextAndIcon from "./textAndIcon";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";

export type MenuPosition = "left" | "right" | "top" | "bottom";

export type menuHelperProps = Omit<React.HTMLAttributes<HTMLMenuElement>, keyof sharedBeerCSSProps> &
    Omit<sharedBeerCSSProps, "position"> & {
        menuData: menuItem[];
        docked?: boolean;
        fullscreen?: boolean;
        open?: boolean;
        noWrap?: boolean;
        position?: MenuPosition;
    };

export const menuHelper = ({
    fullscreen,
    docked,
    menuData,
    noWrap,
    open,
    position,
    active,
    wrap,
    ...props
}: menuHelperProps) => {
    if (fullscreen && docked) {
        return <p>Invalid menu</p>;
    }

    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        position,
        active: active ?? open,
        wrap: wrap ?? (noWrap ? false : undefined),
    });

    const classes = [
        fullscreen ? "max" : docked ? "min" : undefined,
        beerClassName,
    ]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
        <menu className={classes} {...restProps}>
            {menuData.map((v, i) => {
                const key =
                    typeof v.content === "string" || typeof v.content === "number"
                        ? v.content
                        : i;
                return (
                    <li
                        key={key}
                        className={v.selected ? "active" : undefined}
                        onClick={v.onClick}
                    >
                        <TextAndIcon icon={v.icon}>
                            {v.content}
                            {v.subMenu && menuHelper({ menuData: v.subMenu, fullscreen, docked })}
                        </TextAndIcon>
                    </li>
                );
            })}
        </menu>
    );
};

export const divider: menuItem = {
    content: <hr />,
};

export default menuHelper;

export type menuItem = {
    content: string | any;
    icon?: string;
    selected?: boolean;
    onClick?: React.MouseEventHandler<HTMLLIElement>;
    subMenu?: menuItem[];
};
