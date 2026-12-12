import type { Meta, StoryObj } from "@storybook/react";
import { Textarea } from "./textarea";
import { sb_size } from "../../storybookTypes";

const meta: Meta<typeof Textarea> = {
    title: "M3/FormItems/Textarea",
    component: Textarea,
    tags: ["autodocs"],
    argTypes: {
        size: sb_size,
        label: {
            control: "text",
            description: "Floating label voor de textarea",
        },
        output: {
            control: "text",
            description: "Helper- of fouttekst onder het veld",
        },
        invalid: {
            control: "boolean",
            description: "Zet aan bij een validatiefout",
        },
        iconPrefix: {
            control: "text",
            description: "Icoon aan de linkerkant",
        },
        iconSuffix: {
            control: "text",
            description: "Icoon aan de rechterkant",
        },
        border: {
            control: "boolean",
            description: "Zet aan voor border",
        },
        fill: {
            control: "boolean",
            description: "Zet aan voor gevulde achtergrond",
        },
    },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
    args: {
        label: "Beschrijving",
        placeholder: "Typ hier je bericht...",
    },
};

export const FilledBorderless: Story = {
    args: {
        label: "Notitie",
        border: false,
        fill: true,
        placeholder: "Gevulde textarea zonder border",
    },
};

export const WithIconsAndError: Story = {
    args: {
        label: "Opmerking",
        iconPrefix: "edit_note",
        invalid: true,
        output: "Dit veld is verplicht",
        defaultValue: "Ongeldige tekst",
    },
};

export const FixedRows: Story = {
    args: {
        label: "Vaste hoogte (4 rijen)",
        rows: 4,
        placeholder: "Meerdere regels...",
    },
};
