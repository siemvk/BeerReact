import React, { HTMLAttributes, useState } from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";
import { NavItemAnchor, type navItem } from "../NavItemLink";

export type { navItem };

export interface NavBarProps
    extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "onSelect" | keyof sharedBeerCSSProps>,
        Omit<sharedBeerCSSProps, "position"> {
    position?: "bottom" | "top";
    selectedId?: string;
    bigButton?: navItem;
    items: navItem[];
    initialSelected?: string;
    autoUpdateSelected?: boolean;
    hideOnBigScreen?: boolean;
    spread?: boolean;
    classNames?: string[];
    onSelect?: (id: string, item: navItem) => void;
    onChange?: (id: string, item: navItem) => void;
}

export const NavBar = ({
    position = "bottom",
    bigButton,
    selectedId,
    initialSelected,
    autoUpdateSelected = true,
    hideOnBigScreen = true,
    items = [],
    spread = false,
    classNames = [],
    onSelect,
    onChange,
    ...props
}: NavBarProps) => {
    const [internalSelected, setInternalSelected] = useState<string>(
        initialSelected || (items.length > 0 ? items[0].id : "")
    );

    const activeId = selectedId !== undefined ? selectedId : internalSelected;

    const handleItemClick = (item: navItem) => {
        if (autoUpdateSelected) {
            setInternalSelected(item.id);
        }
        item.onClick?.(item);
        onSelect?.(item.id, item);
        onChange?.(item.id, item);
    };

    const { beerClassName, restProps } = splitBeerProps(props);

    const itemClasses = [spread ? "max" : ""].filter(Boolean).join(" ");

    const navClasses = [
        hideOnBigScreen ? "s" : "",
        position,
        "scroll",
        beerClassName,
        ...classNames,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <nav className={navClasses} {...restProps}>
            {bigButton && (
                <button
                    type="button"
                    className="extend square round"
                    onClick={() => handleItemClick(bigButton)}
                >
                    {bigButton.icon && <i>{bigButton.icon}</i>}
                    {bigButton.text && <span>{bigButton.text}</span>}
                    {bigButton.badge}
                </button>
            )}

            {items.map((v) => {
                const isActive = activeId === v.id;
                return (
                    <NavItemAnchor
                        key={v.id}
                        item={v}
                        onActivate={handleItemClick}
                        className={[isActive ? "active" : "", itemClasses].filter(Boolean).join(" ")}
                    >
                        {v.icon && <i>{v.icon}</i>}
                        {v.text && <div>{v.text}</div>}
                    </NavItemAnchor>
                );
            })}
        </nav>
    );
};

export default NavBar;
