import React, { useEffect, useRef, useState } from "react";
import { size } from "../types";
import { Button, ButtonProps } from "../Button/Button";
import Tooltip, { TooltipProps } from "../helpers/tooltip";

export interface SplitButtonProps extends Omit<ButtonProps, "round"> {
  icon?: string;
  size?: size;
  responsive?: boolean;
  menu: React.ReactElement<React.HTMLAttributes<HTMLElement> & { open?: boolean }>;
  tooltip?: React.ReactElement<TooltipProps, typeof Tooltip>;
}

export const SplitButton = ({
  children,
  icon,
  size,
  responsive,
  menu,
  tooltip,
  ...props
}: SplitButtonProps) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const existingMenuClass = menu.props.className ?? "";
  const mergedMenuClass = [existingMenuClass, open ? "active" : undefined]
    .filter(Boolean)
    .join(" ");

  const renderedMenu = React.cloneElement(menu, {
    className: mergedMenuClass || undefined,
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      menu.props.onClick?.(e);
      setOpen(false);
    },
  });

  return (
    <div ref={containerRef}>
      <nav className="group split">
        <Button
          size={size}
          round="left"
          responsive={responsive}
          fab={false}
          icon={icon}
          tooltip={tooltip}
          {...props}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            props.onClick?.(e);
          }}
        >
          {children}
        </Button>
        <div>
          <Button
            type="button"
            icon="keyboard_arrow_down"
            shape="square"
            round="right"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          />
          {renderedMenu}
        </div>
      </nav>
    </div>
  );
};

export { Button };
