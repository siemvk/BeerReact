import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import AutoNavRail from "../../src/helpers/smartNavRail";
import { Box, Button, Header, NavBar, Row, Text, navItem, useBeerTheme } from "../../src";
import About from "./pages/about";
import DocsPage from "./pages/DocsPage";
import KitchenSinkDemo from "./pages/KitchenSinkDemo";
import { COMPONENT_DOCS } from "./pages/docsData";

const SIDEBAR_LABELS: Record<string, string> = {
    grid: "Grid & Cards",
    "main-layout": "MainLayout",
    code: "Code",
    menu: "Menu",
    "checkbox-radio-switch": "Selection",
    "nav-bar-rail": "NavBar & Rail",
    "tabs-navtabs-steppers": "Tabs & Steppers",
    "toolbar-buttongroup": "Toolbar & Group",
    "progress-tooltip-overlay": "Progress & Overlay",
    "dialog-toast-theme": "Dialog & Theme",
};

export default function App() {
    const navigate = useNavigate();
    const location = useLocation();
    const { resolvedMode, toggleMode } = useBeerTheme();

    const pathname = location.pathname.replace(/^\//, "") || "about";
    const mobileSelectedId = pathname.startsWith("docs") ? "docs/box" : pathname;

    const currentDoc = pathname.startsWith("docs/")
        ? COMPONENT_DOCS.find((d) => `docs/${d.id}` === pathname)
        : undefined;

    const pageTitle =
        pathname === "about"
            ? "Home"
            : pathname === "kitchen-sink"
                ? "All Elements"
                : currentDoc
                    ? `Docs · ${SIDEBAR_LABELS[currentDoc.id] ?? currentDoc.name}`
                    : "BeerReact";

    const handleNavigate = (item: navItem) => {
        navigate(`/${item.id}`);
    };

    const bigButton: navItem = {
        id: "about",
        icon: "home",
        text: "Home",
        onClick: handleNavigate,
    };

    const mobileOptions: navItem[] = [{
        id: "kitchen-sink",
        icon: "apps",
        text: "All Elements",
        onClick: handleNavigate,
    }
        ,
    {
        id: "docs/box",
        icon: "menu_book",
        text: "Docs",
        onClick: handleNavigate,
    }];

    const railOptions: navItem[] = [
        {
            id: "kitchen-sink",
            icon: "apps",
            text: "All Elements",
            onClick: handleNavigate,
        }
        ,
        ...COMPONENT_DOCS.map((doc) => ({
            id: `docs/${doc.id}`,
            icon: doc.icon,
            text: SIDEBAR_LABELS[doc.id] ?? doc.name,
            onClick: handleNavigate,
        })),
    ];

    return (
        <AutoNavRail
            navConfig={{
                position: "left",
                initialMenuOpen: true,
                background: "surface-container-low",
                selectedId: pathname,
                items: railOptions,
                bigButton: bigButton,
                autoUpdateSelected: false,
            }}

        >
            <main className="responsive">
                <Header >
                    <Row align="right">
                        <Button
                            size="small"
                            variant="transparent"
                            icon={resolvedMode === "dark" ? "light_mode" : "dark_mode"}
                            onClick={toggleMode}
                        >
                            {resolvedMode === "dark" ? "Light" : "Dark"}
                        </Button>
                    </Row>
                </Header>


                <Routes>
                    <Route path="/" element={<Navigate to="/about" replace />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/docs" element={<Navigate to="/docs/box" replace />} />
                    <Route path="/docs/:id" element={<DocsPage />} />
                    <Route path="/kitchen-sink" element={<KitchenSinkDemo />} />

                    <Route
                        path="*"
                        element={
                            <Box padding="large" align="center">
                                <Text variant="h2">404</Text>
                                <Text variant="p" color="secondary">Page not found</Text>
                            </Box>
                        }
                    />
                </Routes>
            </main>
            <NavBar
                selectedId={mobileSelectedId}
                items={mobileOptions}
                bigButton={bigButton}
                autoUpdateSelected={false}
            />
        </AutoNavRail>
    );
}
