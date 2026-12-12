import React, { HTMLAttributes, useState } from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";
import { NavItemAnchor, type navItem } from "../NavItemLink";

export type { navItem };

export interface NavTabsProps
    extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "onSelect" | keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    selectedId?: string;
    items: navItem[];
    initialSelected?: string;
    autoUpdateSelected?: boolean;
    hideOnMobile?: boolean;
    onSelect?: (id: string, item: navItem) => void;
    onChange?: (id: string, item: navItem) => void;
}

export const NavTabs = ({
    selectedId,
    initialSelected,
    autoUpdateSelected = true,
    items = [],
    hideOnMobile = false,
    onSelect,
    onChange,
    ...props
}: NavTabsProps) => {
    const [internalSelected, setInternalSelected] = useState<string>(
        initialSelected || (items.length > 0 ? items[0].id : "")
    );

    const activeId = selectedId !== undefined ? selectedId : internalSelected;
    const { beerClassName, restProps } = splitBeerProps(props);

    const classes = ["tabbed", "no-scroll", hideOnMobile ? "m l" : "", beerClassName]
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
        <nav className={classes} {...restProps}>
            {items.map((v) => {
                const isActive = activeId === v.id;
                return (
                    <NavItemAnchor
                        key={v.id}
                        item={v}
                        onActivate={handleActivate}
                        className={isActive ? "active" : undefined}
                    >
                        {v.icon && <i>{v.icon}</i>}
                        {v.text && <div>{v.text}</div>}
                    </NavItemAnchor>
                );
            })}
        </nav>
    );
};

export default NavTabs;
