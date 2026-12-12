import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Badge, type BadgeProps } from "./Badge";
import { Button } from "../Button/Button";

const meta: Meta<BadgeProps<"span">> = {
    title: "M3/Badge",
    component: Badge,
    tags: ["autodocs"],
    argTypes: {
        min: {
            control: "boolean",
            description: "Kleine dot-badge zonder tekst (.badge.min)",
        },
        inline: {
            control: "boolean",
            description: "Inline badge i.p.v. absolute overlay (.badge.none)",
        },
        position: {
            control: "select",
            options: [
                undefined,
                "top-right",
                "top-left",
                "bottom-right",
                "bottom-left",
                "top",
                "bottom",
                "left",
                "right",
            ],
            description: "Positie t.o.v. parent",
        },
        border: {
            control: "boolean",
        },
        shape: {
            control: "select",
            options: [undefined, "circle", "square"],
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const OnButton: Story = {
    render: () => (
        <div className="row" style={{ gap: "24px", padding: "16px" }}>
            <Button shape="circle">
                <i>notifications</i>
                <Badge>3</Badge>
            </Button>
            <Button shape="circle">
                <i>mail</i>
                <Badge min position="top-right" />
            </Button>
            <Button shape="circle" variant="transparent">
                <i>shopping_cart</i>
                <Badge background="primary" border>
                    12
                </Badge>
            </Button>
        </div>
    ),
};

export const Inline: Story = {
    args: {
        inline: true,
        children: "NEW",
    },
};

export const InlineVariants: Story = {
    render: () => (
        <div className="row" style={{ gap: "12px" }}>
            <span>
                Inbox <Badge inline>5</Badge>
            </span>
            <span>
                Updates <Badge inline shape="square" background="primary">BETA</Badge>
            </span>
            <span>
                Waarschuwing <Badge inline border>!</Badge>
            </span>
        </div>
    ),
};
