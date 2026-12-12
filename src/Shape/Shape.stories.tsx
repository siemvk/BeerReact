import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Shape, type ShapeProps, type ShapeVariant } from "./Shape";
import { sb_size } from "../storybookTypes";

const allShapes: ShapeVariant[] = [
    "arch",
    "arrow",
    "boom",
    "bun",
    "burst",
    "circle",
    "clamshell",
    "diamond",
    "fan",
    "flower",
    "gem",
    "ghost-ish",
    "heart",
    "leaf-clover4",
    "leaf-clover8",
    "loading-indicator",
    "oval",
    "pentagon",
    "pill",
    "pixel-circle",
    "pixel-triangle",
    "puffy",
    "puffy-diamond",
    "semicircle",
    "sided-cookie4",
    "sided-cookie6",
    "sided-cookie7",
    "sided-cookie9",
    "sided-cookie12",
    "slanted",
    "soft-boom",
    "soft-burst",
    "square",
    "sunny",
    "triangle",
    "very-sunny",
];

const meta: Meta<ShapeProps<"div">> = {
    title: "M3/Shape",
    component: Shape,
    tags: ["autodocs"],
    argTypes: {
        shape: {
            control: "select",
            options: allShapes,
            description: "M3 Expressive shape uit BeerCSS",
        },
        size: sb_size,
        rotate: {
            control: "select",
            options: [false, true, "slow", "fast"],
            description: "Animatie-rotatie (children draaien automatisch tegengesteld)",
        },
        max: {
            control: "boolean",
            description: "Vult de parent container (.shape.max)",
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        shape: "loading-indicator",
        size: "large",
        rotate: "fast",
        children: <i>star</i>,
    },
};

export const RotatingFlower: Story = {
    args: {
        shape: "flower",
        size: "extra",
        rotate: true,
        background: "secondary-container",
        textColor: "secondary",
        children: <i>favorite</i>,
    },
};

export const AllShapes: Story = {
    render: () => (
        <div className="row wrap" style={{ gap: "16px" }}>
            {allShapes.map((variant) => (
                <div key={variant} className="center-align" style={{ width: "88px" }}>
                    <Shape shape={variant} size="medium" />
                    <div className="small-text">{variant}</div>
                </div>
            ))}
        </div>
    ),
};
