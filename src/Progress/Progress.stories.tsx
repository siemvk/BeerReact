import type { Meta, StoryObj } from "@storybook/react";
import { Progress } from "./Progress";

const meta: Meta<typeof Progress> = {
    title: "M3/Progress",
    component: Progress,
    tags: ["autodocs"],
    argTypes: {
        indeterminate: {
            control: "boolean",
            description: "Wordt automatisch afgeleid van value (true als value ontbreekt)",
        },
        wavy: {
            control: "boolean",
            description: "Wavy progress stijl",
        },
        circle: {
            control: "boolean",
            description: "Circulaire progress indicator (default: false)",
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: 30,
        max: 100,
        circle: true,
    },
};

export const IndeterminateLine: Story = {
    args: {
        wavy: true,
    },
};
