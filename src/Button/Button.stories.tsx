import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";
import { sb_size } from "../storybookTypes";
import Tooltip from "../helpers/tooltip";

const meta: Meta<typeof Button> = {
    title: "M3/Button",
    component: Button,
    tags: ["autodocs"],
    argTypes: {
        icon: {
            control: "text",
            description: "The google fonts icon",
        },
        children: {
            control: "text",
            description: "The text of the button or the children",
        },
        size: sb_size,
        fab: {
            control: "boolean",
            description: "Moet dit een FAB zijn",
        },
        responsive: {
            control: "boolean",
            description: "Moet dit responsive zijn",
        },
        extendedFab: {
            control: "boolean",
            description: "Is it an extended FAB",
        },
        tooltip: {
            description: "Tooltip element",
            table: {
                type: {
                    summary: "React.ReactElement<TooltipProps, typeof Tooltip>",
                },
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Filled: Story = {
    args: {
        children: "Base button",
        tooltip: <Tooltip position="bottom">Druk op de knop om er op te drukken</Tooltip>,
    },
};

export const FAB: Story = {
    args: {
        children: "Base button",
        fab: true,
        icon: "home",
        shape: "square",
        extendedFab: false,
    },
};
