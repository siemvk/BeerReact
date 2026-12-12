import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Icon } from "./Icon";
import { Badge } from "../Badge/Badge";
import { sb_size } from "../storybookTypes";

const meta: Meta<typeof Icon> = {
    title: "M3/Icon",
    component: Icon,
    tags: ["autodocs"],
    argTypes: {
        name: {
            control: "text",
            description: "Material Symbol icoon naam",
        },
        size: sb_size,
        fill: {
            control: "boolean",
            description: "Gevuld icoon (.fill)",
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        name: "star",
    },
};

export const FilledPrimary: Story = {
    args: {
        name: "favorite",
        fill: true,
        size: "large",
        textColor: "primary",
    },
};

export const WithBadge: Story = {
    render: () => (
        <Icon name="notifications" size="large">
            <Badge>4</Badge>
        </Icon>
    ),
};
