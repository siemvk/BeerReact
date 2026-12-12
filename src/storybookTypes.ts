import { InputType } from "storybook/internal/csf";

export const sb_size: InputType = {
    control: "select",
    options: ["small", "medium", "large", "extra", undefined],
    description: "The size defaults to medium. optional",
};

export const sb_pos: InputType = {
    control: "select",
    options: ["left", "right", "top", "bottom"],
    description: "waar",
};

export const sb_space: InputType = {
    control: "select",
    options: ["no-space", "small-space", "medium-space", "large-space", undefined],
    description: "The spacing between stuff",
};

export const sb_align: InputType = {
    control: "select",
    options: ["left-align", "center-align", "right-align", "top-align", "bottom-align", undefined],
    description: "How do we align stuff?",
};

export const sb_padding: InputType = {
    control: "select",
    options: ["padding", "no-padding", "tiny-padding", "small-padding", "medium-padding", "large-padding", undefined],
    description: "The padding size",
};
