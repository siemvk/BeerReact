import React from "react";

export type navItem = {
    icon?: string;
    text?: string;
    href?: string;
    badge?: React.ReactNode;
    onClick?: (arg0: navItem) => void;
    id: string;
};

interface NavItemAnchorProps {
    item: navItem;
    className?: string;
    onActivate: (item: navItem) => void;
    children: React.ReactNode;
}

export const NavItemAnchor = ({
    item,
    className,
    onActivate,
    children,
}: NavItemAnchorProps) => {
    const isLink = Boolean(item.href);

    return (
        <a
            href={item.href}
            role={isLink ? undefined : "button"}
            tabIndex={isLink ? undefined : 0}
            aria-current={className?.includes("active") ? "page" : undefined}
            className={className || undefined}
            onClick={(e) => {
                if (!item.href && item.onClick) {
                    e.preventDefault();
                }
                onActivate(item);
            }}
            onKeyDown={
                isLink
                    ? undefined
                    : (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              onActivate(item);
                          }
                      }
            }
        >
            {children}
            {item.badge}
        </a>
    );
};
