import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Slider, type SingleSliderProps } from "./slider";
import { sb_size } from "../../storybookTypes";

const meta: Meta<SingleSliderProps> = {
    title: "M3/FormItems/Slider",
    component: Slider,
    tags: ["autodocs"],
    argTypes: {
        size: sb_size,
        vertical: { control: "boolean", description: "Verticale slider" },
        icon: {
            control: "text",
            description: "Icon",
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        defaultValue: 40,
        min: 0,
        max: 100,
    },
};

export const DualThumbRange: Story = {
    render: () => {
        const [range, setRange] = useState<[number, number]>([25, 75]);
        return (
            <Slider
                value={range}
                min={0}
                max={100}
                onChange={setRange}
            />
        );
    },
};
