import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { NavRail } from "./NavRail";
import { sb_pos } from "../../storybookTypes";

const meta: Meta<typeof NavRail> = {
    title: "M3/Nav/NavRail",
    component: NavRail,
    tags: ["autodocs"],
    argTypes: {
        position: sb_pos,
        initialMenuOpen: {
            control: "boolean",
            description: "Starts with the navigation rail expanded",
        },
        allowSizeChange: {
            control: "boolean",
            description: "Allows toggling open/collapsed state via menu button",
        },
        selectedId: {
            control: "text",
            description: "ID of the currently selected item (controlled mode)",
        },
        initialSelected: {
            control: "text",
            description: "ID of the item selected initially (uncontrolled mode)",
        },
        autoUpdateSelected: {
            control: "boolean",
            description: "Automatically update active tab when clicked",
        },
        bigButton: {
            description: "Optional prominent action button rendered at the top/front",
        },
        items: {
            description: "Array of navigation items with id, icon, and text",
        },
        center: {
            control: "boolean",
            description: "Center the nav items."
        },
    },
    args: {
        center: false
    }
};

export default meta;

type Story = StoryObj<typeof NavRail>;

export const Default: Story = {
    args: {
        position: "left",
        initialMenuOpen: true,
        allowSizeChange: true,
        initialSelected: "home",
        autoUpdateSelected: true,
        bigButton: {
            id: "new_item",
            icon: "add",
            text: "Nieuw",
        },
        children: <img src="https://cdn.hackclub.com/01a05816-8d0f-7c64-a740-a07a95220581/20260525_143827.jpg" className="small"></img>,
        items: [
            {
                id: "home",
                icon: "home",
                text: "Home",
            },
            {
                id: "search",
                icon: "search",
                text: "Zoeken",
            },
            {
                id: "mail",
                icon: "mail",
                text: "Berichten",
            },
            {
                id: "settings",
                icon: "settings",
                text: "Instellingen",
            },
        ],
    },
};


export const Centered: Story = {
    args: {
        position: "left",
        initialMenuOpen: true,
        allowSizeChange: false,
        initialSelected: "home",
        autoUpdateSelected: true,

        // bigButton: {
        //     id: "new_item",
        //     icon: "add",
        //     text: "Nieuw",
        // },
        // children: <img src="https://cdn.hackclub.com/01a05816-8d0f-7c64-a740-a07a95220581/20260525_143827.jpg" className="small"></img>,
        items: [
            {
                id: "home",
                icon: "home",
                text: "Home",
            },
            {
                id: "search",
                icon: "search",
                text: "Zoeken",
            },
            {
                id: "mail",
                icon: "mail",
                text: "Berichten",
            },
            {
                id: "settings",
                icon: "settings",
                text: "Instellingen",
            },
        ],

        center: true
    },
};