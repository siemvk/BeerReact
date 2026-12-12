import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Table } from "./Table";
import { sb_space } from "../storybookTypes";

const sampleRows = (
    <>
        <thead>
            <tr>
                <th>Naam</th>
                <th>Rol</th>
                <th className="min">Status</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Sanne</td>
                <td>Designer</td>
                <td className="min">Actief</td>
            </tr>
            <tr>
                <td>Bram</td>
                <td>Developer</td>
                <td className="min">Actief</td>
            </tr>
            <tr>
                <td>Lotte</td>
                <td>PM</td>
                <td className="min">Verlof</td>
            </tr>
        </tbody>
    </>
);

const meta: Meta<typeof Table> = {
    title: "M3/Table",
    component: Table,
    tags: ["autodocs"],
    argTypes: {
        border: {
            control: "boolean",
            description: "Toont randen tussen rijen en onder de header",
        },
        stripes: {
            control: "boolean",
            description: "Afwisselende rij-achtergronden",
        },
        scrollable: {
            control: "boolean",
            description: "Omhult de tabel met een BeerCSS .scroll container (background defaults to surface)",
        },
        maxHeight: {
            control: "text",
            description: "Zet max-height op de scroll container en activeert scrollable automatisch",
        },
        stickyHeader: {
            control: "boolean",
            description: "Maakt <thead> automatisch sticky tijdens scrollen",
        },
        space: sb_space,
    },
};

export default meta;
type Story = StoryObj<typeof Table>;

export const Default: Story = {
    args: {
        border: true,
        children: sampleRows,
    },
};

export const Striped: Story = {
    args: {
        border: true,
        stripes: true,
        children: sampleRows,
    },
};

export const Spacious: Story = {
    args: {
        border: true,
        space: "large",
        children: sampleRows,
    },
};

export const ScrollableWithFixedHeader: Story = {
    args: {
        border: true,
        stripes: true,
        stickyHeader: true,
        maxHeight: 140,
        children: (
            <>
                <thead>
                    <tr>
                        <th>Naam</th>
                        <th>Rol</th>
                        <th className="min">Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td>Sanne</td><td>Designer</td><td className="min">Actief</td></tr>
                    <tr><td>Bram</td><td>Developer</td><td className="min">Actief</td></tr>
                    <tr><td>Lotte</td><td>PM</td><td className="min">Verlof</td></tr>
                    <tr><td>Daan</td><td>QA</td><td className="min">Actief</td></tr>
                    <tr><td>Noa</td><td>Ops</td><td className="min">Actief</td></tr>
                </tbody>
            </>
        ),
    },
};
