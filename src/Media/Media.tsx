import React from "react";
import { size } from "../types";
import { sharedBeerCSSProps, splitBeerProps } from "../beerSharedProps";
import { Shape, type ShapeOwnProps, type ShapeVariant } from "../Shape/Shape";

export type MediaElement = "img" | "video" | "svg";

export type MediaOwnProps<E extends MediaElement = "img"> = Omit<
    sharedBeerCSSProps,
    "shape"
> & {
    as?: E;
    size?: "tiny" | size;
    responsive?: boolean;
    emptyState?: boolean;
    shape?: ShapeVariant;
    rotate?: ShapeOwnProps["rotate"];
};

export type MediaProps<E extends MediaElement = "img"> = MediaOwnProps<E> &
    Omit<React.ComponentPropsWithRef<E>, keyof MediaOwnProps<E>>;

type MediaComponent = <E extends MediaElement = "img">(
    props: MediaProps<E>
) => React.ReactNode;

export const Media = React.forwardRef(function Media<E extends MediaElement = "img">(
    { as, size, responsive, emptyState, shape, rotate, beerSize, width, ...props }: MediaProps<E>,
    ref: React.ForwardedRef<unknown>
) {
    const Component = (as ?? "img") as React.ElementType;
    const isNativeMediaShape = shape === undefined || shape === "circle" || shape === "square";

    if (!isNativeMediaShape) {
        const { beerClassName, restProps } = splitBeerProps(
            props as sharedBeerCSSProps & { className?: string }
        );
        const mediaClass = ["responsive", emptyState ? "empty-state" : undefined]
            .filter(Boolean)
            .join(" ");

        return (
            <Shape
                shape={shape}
                size={size ?? beerSize}
                rotate={rotate}
                className={beerClassName}
            >
                <Component ref={ref} className={mediaClass} {...restProps} />
            </Shape>
        );
    }

    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        shape,
        beerSize: beerSize ?? size,
        width: width ?? (responsive ? "responsive" : undefined),
    } as sharedBeerCSSProps & { className?: string });

    const classes = [emptyState ? "empty-state" : undefined, beerClassName]
        .filter(Boolean)
        .join(" ") || undefined;

    return <Component ref={ref} className={classes} {...restProps} />;
}) as MediaComponent;

export default Media;
