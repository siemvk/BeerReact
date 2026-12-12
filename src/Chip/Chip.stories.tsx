import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Chip, type ChipProps } from "./Chip";
import { Media } from "../Media/Media";

const meta: Meta<ChipProps<"button">> = {
    title: "M3/Chip",
    component: Chip,
    tags: ["autodocs"],
    argTypes: {
        size: {
            control: "select",
            options: ["small", "medium", "large"],
            description: "Grootte van de chip (small = BeerCSS default)",
        },
        fill: {
            control: "boolean",
            description: "Gevulde chip zonder border",
        },
        selected: {
            control: "boolean",
            description: "Actieve/geselecteerde filter-chip state",
        },
        round: {
            control: "boolean",
            description: "Volledig afgeronde pill-vorm",
        },
        icon: {
            control: "text",
            description: "Linkse Material Symbol icon",
        },
        trailingIcon: {
            control: "text",
            description: "Rechtse Material Symbol icon (bijv. close)",
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        icon: "event",
        children: "Toevoegen aan agenda",
    },
};

export const FilledRounded: Story = {
    args: {
        fill: true,
        round: true,
        icon: "star",
        children: "Favoriet",
    },
};

export const FilterChips: Story = {
    render: () => {
        const [selected, setSelected] = useState<string[]>(["react"]);
        const toggle = (id: string) =>
            setSelected((prev) =>
                prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
            );

        return (
            <div className="row wrap" style={{ gap: "8px" }}>
                {["react", "typescript", "beercss"].map((tag) => {
                    const isSelected = selected.includes(tag);
                    return (
                        <Chip
                            key={tag}
                            selected={isSelected}
                            icon={isSelected ? "done" : undefined}
                            onClick={() => toggle(tag)}
                        >
                            {tag}
                        </Chip>
                    );
                })}
            </div>
        );
    },
};

export const WithAvatarAndClose: Story = {
    args: {
        round: true,
        avatar: (
            <Media
                src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=200&auto=format&fit=crop"
                alt="User"
                className="responsive"
            />
        ),
        trailingIcon: "close",
        children: "Siem",
    },
};
