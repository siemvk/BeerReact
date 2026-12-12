import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Footer, Header, Main, MainLayout } from "./MainLayout";
import { NavRail } from "../Navs/NavRail/NavRail";
import { Row } from "../Row/Row";
import { Text } from "../Text/Text";
import { Button } from "../Button/Button";

const meta: Meta<typeof MainLayout> = {
    title: "M3/Layout/MainLayout",
    component: MainLayout,
    tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof MainLayout>;

export const AppShell: Story = {
    render: () => (
        <MainLayout style={{ minHeight: "340px", border: "1px solid var(--outline-variant)" }}>
            <NavRail
                hideOnMobile={false}
                initialMenuOpen={false}
                style={{ position: "relative", blockSize: "auto", minBlockSize: "340px" }}
                items={[
                    { id: "home", icon: "home", text: "Home" },
                    { id: "settings", icon: "settings", text: "Instellingen" },
                ]}
            />
            <Header background="surface-container">
                <Row>
                    <Text variant="h6" style={{ flex: 1 }}>App Header</Text>
                    <Button variant="transparent" icon="account_circle">Profiel</Button>
                </Row>
            </Header>
            <Main padding="medium">
                <Text variant="h5">Hoofdinhoud</Text>
                <Text variant="p" color="secondary">
                    BeerCSS `:has(&gt; main)` plaatst NavRail, Header, Main en Footer automatisch in de juiste grid-areas.
                </Text>
            </Main>
            <Footer background="surface-container-low">
                <Text size="small" color="secondary">© 2026 BeerReact</Text>
            </Footer>
        </MainLayout>
    ),
};
