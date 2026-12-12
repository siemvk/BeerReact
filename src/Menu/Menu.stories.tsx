import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Menu } from "./Menu";
import { Button } from "../Button/Button";

const meta: Meta<typeof Menu> = {
    title: "M3/Menu",
    component: Menu,
    tags: ["autodocs"],
    argTypes: {
        open: { control: "boolean" },
        noWrap: { control: "boolean" },
        docked: { control: "boolean" },
        fullscreen: { control: "boolean" },
        closeOnSelect: { control: "boolean" },
        position: {
            control: "select",
            options: [undefined, "left", "right", "top", "bottom"],
        },
    },
};

export default meta;
type Story = StoryObj<typeof Menu>;

export const Interactive: Story = {
    render: () => {
        const [open, setOpen] = useState(true);
        const [selected, setSelected] = useState("edit");
        return (
            <div style={{ minHeight: "220px" }}>
                <Menu
                    open={open}
                    noWrap
                    onClose={() => setOpen(false)}
                    anchor={
                        <Button onClick={() => setOpen((o) => !o)}>
                            {open ? "Sluit menu" : "Open menu"}
                        </Button>
                    }
                >
                    <Menu.Item
                        icon="edit"
                        selected={selected === "edit"}
                        onClick={() => setSelected("edit")}
                    >
                        Bewerken
                    </Menu.Item>
                    <Menu.Item
                        icon="share"
                        selected={selected === "share"}
                        onClick={() => setSelected("share")}
                    >
                        Delen
                    </Menu.Item>
                    <Menu.Divider />
                    <Menu.Item
                        icon="delete"
                        selected={selected === "delete"}
                        onClick={() => setSelected("delete")}
                    >
                        Verwijderen
                    </Menu.Item>
                </Menu>
            </div>
        );
    },
};
