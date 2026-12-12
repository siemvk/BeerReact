import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Expansion } from "./Expansion";
import { List } from "../List/List";
import { Row } from "../Row/Row";
import { Icon } from "../Icon/Icon";
import { Text } from "../Text/Text";

const meta: Meta<typeof Expansion> = {
    title: "M3/Expansion",
    component: Expansion,
    tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Expansion>;

export const Default: Story = {
    args: {
        summary: (
            <Row>
                <Icon name="expand_more" />
                <Text bold>Klik om uit te klappen</Text>
            </Row>
        ),
        children: (
            <List border={false}>
                <li>Item 1</li>
                <li>Item 2</li>
            </List>
        ),
    },
};

export const InCard: Story = {
    render: () => (
        <Expansion
            open
            padding="medium"
            border
            round="small"
            summary={<Text bold>Opengeklapte details</Text>}
        >
            <Text variant="p" color="secondary">
                Inhoud binnen een BeerCSS Expansion / details-element.
            </Text>
        </Expansion>
    ),
};
