import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Overlay } from "./Overlay";
import { Button } from "../Button/Button";

const meta: Meta<typeof Overlay> = {
    title: "M3/Overlay",
    component: Overlay,
    tags: ["autodocs"],
    argTypes: {
        open: {
            control: "boolean",
            description: "Toont de overlay",
        },
        blur: {
            control: "select",
            options: [false, true, "small", "large"],
            description: "Optioneel blur-effect",
        },
    },
};

export default meta;
type Story = StoryObj<typeof Overlay>;

export const Interactive: Story = {
    render: () => {
        const [open, setOpen] = useState(false);
        return (
            <>
                <Button onClick={() => setOpen(true)}>Open Overlay</Button>
                <Overlay open={open} blur="small" onClose={() => setOpen(false)} />
            </>
        );
    },
};
