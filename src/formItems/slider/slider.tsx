import React, { useState } from "react";
import { size } from "../../types";
import { sharedBeerCSSProps, splitBeerProps } from "../../beerSharedProps";
import { Tooltip, TooltipProps } from "../../helpers/tooltip";

type SliderTooltip = React.ReactNode | TooltipProps;

function renderSliderTooltip(value: SliderTooltip) {
    if (value == null || value === false) return null;
    if (
        typeof value === "object" &&
        !React.isValidElement(value) &&
        !Array.isArray(value) &&
        !(Symbol.iterator in value)
    ) {
        return <Tooltip {...(value as TooltipProps)} />;
    }
    return <Tooltip>{value as React.ReactNode}</Tooltip>;
}

type SliderBaseProps = Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "size" | "value" | "defaultValue" | "onChange" | keyof sharedBeerCSSProps
> &
    sharedBeerCSSProps & {
        size?: size;
        vertical?: boolean;
        /** BeerCSS `.max` thick slider variant. */
        full?: boolean;
        tooltip?: SliderTooltip;
        secondTooltip?: SliderTooltip;
        icon?: string;
    };

export type SingleSliderProps = SliderBaseProps & {
    value?: number;
    defaultValue?: number;
    onChange?: (value: number, event: React.ChangeEvent<HTMLInputElement>) => void;
};

export type RangeSliderProps = SliderBaseProps &
    (
        | {
              value: [number, number];
              defaultValue?: [number, number];
              onChange?: (value: [number, number], event: React.ChangeEvent<HTMLInputElement>) => void;
          }
        | {
              value?: [number, number];
              defaultValue: [number, number];
              onChange?: (value: [number, number], event: React.ChangeEvent<HTMLInputElement>) => void;
          }
    );

export type SliderProps = SingleSliderProps | RangeSliderProps;

type SliderComponent = {
    (props: SingleSliderProps & React.RefAttributes<HTMLInputElement>): React.ReactNode;
    (props: RangeSliderProps & React.RefAttributes<HTMLInputElement>): React.ReactNode;
};

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(function Slider(
    {
        size,
        vertical,
        full = false,
        icon,
        tooltip,
        secondTooltip,
        beerSize,
        direction,
        flexDirection,
        value,
        defaultValue,
        onChange,
        ...props
    },
    ref
) {
    const isRange = Array.isArray(value) || Array.isArray(defaultValue);
    const [internalRange, setInternalRange] = useState<[number, number]>(
        Array.isArray(defaultValue) ? defaultValue : [0, 100]
    );
    const activeRange: [number, number] = Array.isArray(value) ? value : internalRange;

    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        beerSize: beerSize ?? size,
        direction: direction ?? flexDirection ?? (vertical ? "vertical" : undefined),
    });

    const classes = ["slider", full ? "max" : undefined, beerClassName].filter(Boolean).join(" ");

    const handleSingleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        (onChange as SingleSliderProps["onChange"])?.(Number(e.target.value), e);
    };

    const handleRangeChange = (thumbIndex: 0 | 1) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const nextVal = Number(e.target.value);
        const nextRange: [number, number] =
            thumbIndex === 0 ? [nextVal, activeRange[1]] : [activeRange[0], nextVal];
        if (!Array.isArray(value)) {
            setInternalRange(nextRange);
        }
        (onChange as RangeSliderProps["onChange"])?.(nextRange, e);
    };

    return (
        <div className={classes}>
            {isRange ? (
                <>
                    <input
                        ref={ref}
                        type="range"
                        {...restProps}
                        value={Array.isArray(value) ? value[0] : undefined}
                        defaultValue={!Array.isArray(value) && Array.isArray(defaultValue) ? defaultValue[0] : undefined}
                        onChange={handleRangeChange(0)}
                    />
                    <input
                        type="range"
                        {...restProps}
                        value={Array.isArray(value) ? value[1] : undefined}
                        defaultValue={!Array.isArray(value) && Array.isArray(defaultValue) ? defaultValue[1] : undefined}
                        onChange={handleRangeChange(1)}
                    />
                </>
            ) : (
                <input
                    ref={ref}
                    type="range"
                    {...restProps}
                    value={value}
                    defaultValue={defaultValue}
                    onChange={handleSingleChange}
                />
            )}
            <span>
                <i>{icon}</i>
            </span>
            {tooltip !== undefined && tooltip !== false && (
                <>
                    {renderSliderTooltip(tooltip)}
                    {isRange && renderSliderTooltip(secondTooltip ?? tooltip)}
                </>
            )}
        </div>
    );
}) as SliderComponent;

export default Slider;
