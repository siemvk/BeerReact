import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Row, type RowProps } from "./Row";
import { Button } from "../Button/Button";

const meta: Meta<RowProps<"div">> = {
    title: "M3/Layout/Row",
    component: Row,
    tags: ["autodocs"],
    argTypes: {
        min: {
            control: "boolean",
            description: "Inline-flex rij (.row.min)",
        },
        wrap: {
            control: "boolean",
            description: "Laat items naar de volgende regel wrappen",
        },
        space: {
            control: "select",
            options: [undefined, "no", "tiny", "small", "medium", "large"],
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: (args) => (
        <Row {...args}>
            <Button>Eerste</Button>
            <Button variant="transparent">Tweede</Button>
            <Button variant="primary">Derde</Button>
        </Row>
    ),
};

export const WrappedWithSpace: Story = {
    args: {
        wrap: true,
        space: "large",
    },
    render: (args) => (
        <Row {...args}>
            <Button>Item 1</Button>
            <Button>Item 2</Button>
            <Button>Item 3</Button>
            <Button>Item 4</Button>
        </Row>
    ),
};
