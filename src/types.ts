export type size = "small" | "medium" | "large" | "extra";

export type pos = "left" | "right" | "top" | "bottom" | "";

export type space = "no-space" | "small-space" | "medium-space" | "large-space" | "space";

export type align = "left-align" | "center-align" | "right-align" | "middle-align" | "top-align" | "bottom-align";

export type padding = "padding" | "no-padding" | "tiny-padding" | "small-padding" | "medium-padding" | "large-padding";

export type rounding = "round" | "no-round" | "left-round" | "right-round" | "top-round" | "bottom-round";

export function classnamesGen(inpurt: (string | undefined)[]): string {
    return inpurt.filter(Boolean).join(" ");
}
