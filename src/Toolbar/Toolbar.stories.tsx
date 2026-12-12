import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { ButtonGroup, Toolbar } from "./Toolbar";
import { Button } from "../Button/Button";

const meta: Meta<typeof Toolbar> = {
    title: "M3/Nav/Toolbar & ButtonGroup",
    component: Toolbar,
    tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Toolbar>;

export const DefaultToolbar: Story = {
    render: () => {
        const [active, setActive] = useState("edit");
        return (
            <Toolbar background="surface-container">
                <Toolbar.Item
                    icon="edit"
                    active={active === "edit"}
                    onClick={() => setActive("edit")}
                >
                    Bewerken
                </Toolbar.Item>
                <Toolbar.Item
                    icon="share"
                    active={active === "share"}
                    onClick={() => setActive("share")}
                >
                    Delen
                </Toolbar.Item>
                <Toolbar.Item
                    icon="delete"
                    active={active === "delete"}
                    onClick={() => setActive("delete")}
                >
                    Verwijderen
                </Toolbar.Item>
            </Toolbar>
        );
    },
};

export const ConnectedButtonGroup: Story = {
    render: () => {
        const [selected, setSelected] = useState("day");
        return (
            <ButtonGroup connected>
                {["day", "week", "month"].map((mode) => (
                    <Button
                        key={mode}
                        active={selected === mode}
                        onClick={() => setSelected(mode)}
                    >
                        {mode}
                    </Button>
                ))}
            </ButtonGroup>
        );
    },
};
