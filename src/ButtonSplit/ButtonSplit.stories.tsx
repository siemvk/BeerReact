import type { Meta, StoryObj } from "@storybook/react";
import { SplitButton } from "./ButtonSplit";
import { Menu } from "../Menu/Menu";
import { sb_size } from "../storybookTypes";

const meta: Meta<typeof SplitButton> = {
    title: "M3/SplitButton",
    component: SplitButton,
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
        responsive: {
            control: "boolean",
            description: "Moet dit responsive zijn",
        },
        menu: {
            description: "Het dropdown menu",
            table: {
                type: {
                    summary: 'React.ReactElement<React.HTMLAttributes<HTMLElement>, "menu">',
                },
            },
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
        menu: (
            <Menu noWrap>
                <Menu.Item icon="bolt">Actie 1</Menu.Item>
                <Menu.Item icon="star">Actie 2</Menu.Item>
            </Menu>
        ),
    },
};
