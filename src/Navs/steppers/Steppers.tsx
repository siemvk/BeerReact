import React, { HTMLAttributes } from "react";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";

export type navItem = {
    icon?: string;
    text?: string;
    onClick?: (arg0: navItem) => void;
};

export interface SteppersProps
    extends Omit<HTMLAttributes<HTMLElement>, "onChange" | "onSelect" | keyof sharedBeerCSSProps>,
        sharedBeerCSSProps {
    selectedId?: number;
    items: navItem[];
    hideOnMobile?: boolean;
    onSelect?: (index: number) => void;
    onChange?: (index: number) => void;
}

export const Steppers = ({
    selectedId = 0,
    items = [],
    hideOnMobile = false,
    align,
    onSelect,
    onChange,
    ...props
}: SteppersProps) => {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        align,
    });

    const navClass = [hideOnMobile ? "m l" : "", beerClassName]
        .filter(Boolean)
        .join(" ");

    const isCenter =
        align === "center" || (Array.isArray(align) && align.includes("center"));

    return (
        <nav className={navClass || undefined} {...restProps}>
            {items.map((v, index) => {
                const isDone = index < selectedId;
                const isDisabled = index > selectedId;

                const button = (
                    <button
                        key={index}
                        type="button"
                        className="circle small"
                        disabled={isDisabled}
                        onClick={() => {
                            v.onClick?.(v);
                            onSelect?.(index);
                            onChange?.(index);
                        }}
                    >
                        {isDone ? <i>{v.icon || "done"}</i> : v.icon ? <i>{v.icon}</i> : index + 1}
                    </button>
                );

                return (
                    <React.Fragment key={index}>
                        {isCenter ? (
                            <div className="center-align">
                                {button}
                                {v.text && <div className="small-margin">{v.text}</div>}
                            </div>
                        ) : (
                            <>
                                {button}
                                {v.text && <div>{v.text}</div>}
                            </>
                        )}
                        {index < items.length - 1 && <hr className="max" />}
                    </React.Fragment>
                );
            })}
        </nav>
    );
};

export default Steppers;
