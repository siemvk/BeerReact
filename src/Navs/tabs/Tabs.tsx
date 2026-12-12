import React, { HTMLAttributes, useState } from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";
import TextAndIcon from "../../helpers/textAndIcon";
import { NavItemAnchor, type navItem } from "../NavItemLink";

export type { navItem };

export interface TabsProps
    extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "onSelect" | keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    selectedId?: string;
    items: navItem[];
    initialSelected?: string;
    autoUpdateSelected?: boolean;
    hideOnMobile?: boolean;
    min?: boolean;
    vertical?: boolean;
    onSelect?: (id: string, item: navItem) => void;
    onChange?: (id: string, item: navItem) => void;
}

export interface Tabs extends TabsProps {}

export const Tabs = ({
    selectedId,
    initialSelected,
    autoUpdateSelected = true,
    items = [],
    hideOnMobile = false,
    min = false,
    vertical = false,
    direction,
    flexDirection,
    onSelect,
    onChange,
    ...props
}: TabsProps) => {
    const [internalSelected, setInternalSelected] = useState<string>(
        initialSelected || (items.length > 0 ? items[0].id : "")
    );

    const activeId = selectedId !== undefined ? selectedId : internalSelected;

    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        direction: direction ?? flexDirection ?? (vertical ? "vertical" : undefined),
    });

    const classes = [
        "tabs",
        "no-scroll",
        hideOnMobile ? "m l" : "",
        min ? "min" : "max",
        beerClassName,
    ]
        .filter(Boolean)
        .join(" ");

    const handleActivate = (item: navItem) => {
        if (autoUpdateSelected) {
            setInternalSelected(item.id);
        }
        item.onClick?.(item);
        onSelect?.(item.id, item);
        onChange?.(item.id, item);
    };

    return (
        <div className={classes} {...restProps}>
            {items.map((v) => {
                const isActive = activeId === v.id;
                return (
                    <NavItemAnchor
                        key={v.id}
                        item={v}
                        onActivate={handleActivate}
                        className={isActive ? "active" : undefined}
                    >
                        <TextAndIcon icon={v.icon}>{v.text}</TextAndIcon>
                    </NavItemAnchor>
                );
            })}
        </div>
    );
};

export default Tabs;
