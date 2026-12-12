import { useState } from "react";
import {
    Badge,
    Blockquote,
    Box,
    Button,
    ButtonGroup,
    Card,
    Checkbox,
    Chip,
    Code,
    Dialog,
    Divider,
    Expansion,
    Fieldset,
    Footer,
    Grid,
    GridCard,
    Header,
    Icon,
    Input,
    List,
    Main,
    MainLayout,
    Media,
    Menu,
    NavBar,
    Overlay,
    Progress,
    Radio,
    Row,
    Select,
    Shape,
    Slider,
    Space,
    SplitButton,
    Steppers,
    StyledIcon,
    Switch,
    Table,
    Tabs,
    Text,
    Textarea,
    Toolbar,
    Tooltip,
    useBeerTheme,
    useToast,
} from "../../../src";

const catImg =
    "https://cdn.hackclub.com/01a05816-8d0f-7c64-a740-a07a95220581/20260525_143827.jpg";

export function ElementPreview({ id }: { id: string }) {
    const { addToast } = useToast();
    const { resolvedMode, toggleMode, setThemeColor, resetTheme } = useBeerTheme();

    const [boxDir, setBoxDir] = useState<"row" | "column">("row");
    const [boxBg, setBoxBg] = useState<"surface-container" | "primary-container">("surface-container");
    const [chipSelected, setChipSelected] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);
    const [sliderVal, setSliderVal] = useState(45);
    const [rangeVal, setRangeVal] = useState<[number, number]>([20, 80]);
    const [tabId, setTabId] = useState("home");
    const [toolbarId, setToolbarId] = useState("edit");
    const [groupId, setGroupId] = useState("day");
    const [step, setStep] = useState(1);
    const [overlayOpen, setOverlayOpen] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [switchOn, setSwitchOn] = useState(true);

    switch (id) {
        case "box":
            return (
                <Box>
                    <Box
                        as="section"
                        direction={boxDir}
                        align="middle"
                        padding="medium"
                        background={boxBg}
                        round="small"
                        elevate="small"
                        border
                    >
                        <Icon name="widgets" size="large" />
                        <Box>
                            <Text bold>Box ({boxDir})</Text>
                            <Text variant="p" size="small" color="secondary">{boxBg}</Text>
                        </Box>
                    </Box>
                    <Space size="small" />
                    <Row wrap space="tiny">
                        <Chip selected={boxDir === "row"} onClick={() => setBoxDir("row")}>row</Chip>
                        <Chip selected={boxDir === "column"} onClick={() => setBoxDir("column")}>column</Chip>
                        <Chip selected={boxBg === "surface-container"} onClick={() => setBoxBg("surface-container")}>surface-container</Chip>
                        <Chip selected={boxBg === "primary-container"} onClick={() => setBoxBg("primary-container")}>primary-container</Chip>
                    </Row>
                </Box>
            );
        case "grid":
            return (
                <Grid space="small">
                    <GridCard s={12} m={6} padding background="surface-container">Kolom 1 (s=12, m=6)</GridCard>
                    <GridCard s={12} m={6} padding background="surface-container">Kolom 2 (s=12, m=6)</GridCard>
                </Grid>
            );
        case "row":
            return (
                <Row wrap space="small">
                    <Button>Een</Button>
                    <Button variant="transparent">Twee</Button>
                    <Button variant="primary">Drie</Button>
                </Row>
            );
        case "main-layout":
            return (
                <MainLayout background="surface-container-low" round="small" style={{ minHeight: "160px", overflow: "hidden" }}>
                    <Header background="surface-container">
                        <Row><Text variant="h6">Header</Text></Row>
                    </Header>
                    <Main padding="small"><Text variant="p">Main content</Text></Main>
                    <Footer background="surface-container-low"><Text size="small">Footer</Text></Footer>
                </MainLayout>
            );
        case "space":
            return (
                <Box border padding="small">
                    <Text size="small">Boven</Text>
                    <Space size="medium" background="primary-container" />
                    <Text size="small">Onder (medium space ertussen)</Text>
                </Box>
            );
        case "divider":
            return (
                <Box>
                    <Divider size="small" />
                    <Row align="middle">
                        <Text>Links</Text>
                        <Divider vertical />
                        <Text>Rechts</Text>
                    </Row>
                    <Divider size="small" />
                </Box>
            );
        case "text":
            return (
                <Box>
                    <Text variant="h3" size="small" color="primary" bold>Heading (h3 small)</Text>
                    <Text variant="p" italic lineHeight="large">Alinea met italic &amp; large lineHeight.</Text>
                </Box>
            );
        case "code":
            return (
                <Box>
                    <Code padding="tiny">npm install @siemsiem/beerreact</Code>
                    <Blockquote>Material 3 citaat met BeerCSS styling.</Blockquote>
                </Box>
            );
        case "icon":
            return (
                <Row space="large">
                    <Icon name="star" size="small" />
                    <Icon name="favorite" size="medium" fill textColor="error" />
                    <Icon name="notifications" size="large"><Badge>3</Badge></Icon>
                </Row>
            );
        case "styled-icon":
            return (
                <Row>
                    <StyledIcon icon="star" shape="square" fill />
                    <StyledIcon icon="home" shape="square" round fill />
                    <StyledIcon icon="bolt" shape="circle" fill={false} />
                </Row>
            );
        case "shape":
            return (
                <Row wrap>
                    <Shape shape="loading-indicator" size="medium" rotate="fast"><Icon name="star" /></Shape>
                    <Shape shape="flower" size="large" rotate="slow" background="secondary-container" textColor="secondary"><Icon name="favorite" fill /></Shape>
                    <Shape shape="sided-cookie9" size="medium" />
                </Row>
            );
        case "media":
            return (
                <Row wrap>
                    <Media src={catImg} alt="Circle" shape="circle" size="large" />
                    <Media src={catImg} alt="Flower" shape="flower" size="large" />
                    <Media src={catImg} alt="Heart" shape="heart" size="large" />
                </Row>
            );
        case "button":
            return (
                <Row wrap>
                    <Button variant="primary" icon="add" ripple="fast">Primary</Button>
                    <Button variant="transparent" icon="edit">Transparent</Button>
                    <Button fab shape="circle" icon="navigation" />
                    <Button extendedFab icon="add">Extended</Button>
                </Row>
            );
        case "split-button":
            return (
                <SplitButton
                    icon="send"
                    onClick={() => addToast({ text: "Hoofdactie" })}
                    menu={
                        <Menu noWrap>
                            <Menu.Item icon="schedule" onClick={() => addToast({ text: "Ingepland" })}>Inplannen</Menu.Item>
                            <Menu.Item icon="save" onClick={() => addToast({ text: "Concept opgeslagen" })}>Als concept</Menu.Item>
                        </Menu>
                    }
                >
                    Verstuur
                </SplitButton>
            );
        case "chip":
            return (
                <Row wrap>
                    <Chip selected={chipSelected} icon={chipSelected ? "done" : undefined} onClick={() => setChipSelected(!chipSelected)}>
                        Klik mij ({chipSelected ? "selected" : "unselected"})
                    </Chip>
                    <Chip round fill trailingIcon="close">Tag</Chip>
                </Row>
            );
        case "badge":
            return (
                <Row space="large">
                    <Button shape="circle"><Icon name="mail" /><Badge position="top-right" min /></Button>
                    <Button shape="circle" variant="transparent"><Icon name="notifications" /><Badge>5</Badge></Button>
                    <Badge inline background="primary">Inline Ready</Badge>
                </Row>
            );
        case "menu":
            return (
                <Menu
                    open={menuOpen}
                    onClose={() => setMenuOpen(false)}
                    noWrap
                    anchor={<Button onClick={() => setMenuOpen((o) => !o)}>{menuOpen ? "Sluit menu" : "Open menu"}</Button>}
                >
                    <Menu.Item icon="edit" selected>Bewerken</Menu.Item>
                    <Menu.Item icon="share">Delen</Menu.Item>
                    <Menu.Divider />
                    <Menu.Item icon="delete">Verwijderen</Menu.Item>
                </Menu>
            );
        case "card":
            return (
                <Card padding="medium" background="surface-container" elevate="small" round="small">
                    <Text variant="h6">Card Titel</Text>
                    <Text variant="p" color="secondary">Card met elevate="small" en background="surface-container".</Text>
                </Card>
            );
        case "list":
            return (
                <List border space="small">
                    <li><Icon name="folder" /><span>Documenten</span></li>
                    <li><Icon name="star" /><span>Favorieten</span></li>
                </List>
            );
        case "expansion":
            return (
                <Expansion border round="small" padding="small" summary={<Text bold>Klik om uit te klappen</Text>}>
                    <Text variant="p" color="secondary">Uitgeklapte inhoud via Expansion.</Text>
                </Expansion>
            );
        case "table":
            return (
                <Table border stripes stickyHeader maxHeight={150}>
                    <thead>
                        <tr><th>Element</th><th className="min">Status</th></tr>
                    </thead>
                    <tbody>
                        {["Box", "Table", "Slider", "Menu", "Badge"].map((row) => (
                            <tr key={row}><td>{row}</td><td className="min"><Badge inline background="primary">Ready</Badge></td></tr>
                        ))}
                    </tbody>
                </Table>
            );
        case "input":
            return <Input label="Email" iconPrefix="mail" placeholder="naam@domein.nl" />;
        case "textarea":
            return <Textarea label="Bericht" iconPrefix="edit_note" rows={3} placeholder="Typ hier..." />;
        case "select":
            return (
                <Select label="Rol" defaultValue="dev">
                    <option value="dev">Developer</option>
                    <option value="des">Designer</option>
                </Select>
            );
        case "checkbox-radio-switch":
            return (
                <Fieldset legend="Selectie controls">
                    <Checkbox defaultChecked>Checkbox</Checkbox>
                    <Radio name="docRadio" defaultChecked>Radio</Radio>
                    <Switch icon={switchOn ? "check" : "close"} checked={switchOn} onChange={(e) => setSwitchOn(e.target.checked)} />
                </Fieldset>
            );
        case "slider":
            return (
                <Box>
                    <Text size="small">Single ({sliderVal}%)</Text>
                    <Slider value={sliderVal} min={0} max={100} tooltip={`${sliderVal}%`} onChange={setSliderVal} />
                    <Space size="small" />
                    <Text size="small">Range ({rangeVal[0]} – {rangeVal[1]})</Text>
                    <Slider value={rangeVal} min={0} max={100} onChange={setRangeVal} />
                </Box>
            );
        case "nav-bar-rail":
            return (
                <NavBar
                    position="top"
                    hideOnBigScreen={false}
                    style={{ position: "relative" }}
                    items={[
                        { id: "home", icon: "home", text: "Home" },
                        { id: "mail", icon: "mail", text: "Mail", badge: <Badge>2</Badge> },
                    ]}
                />
            );
        case "tabs-navtabs-steppers":
            return (
                <Box>
                    <Tabs
                        selectedId={tabId}
                        onSelect={setTabId}
                        items={[
                            { id: "home", icon: "home", text: "Home" },
                            { id: "info", icon: "info", text: "Info" },
                        ]}
                    />
                    <Space size="small" />
                    <Steppers
                        selectedId={step}
                        onSelect={setStep}
                        align="center"
                        items={[{ text: "Stap 1" }, { text: "Stap 2" }, { text: "Stap 3" }]}
                    />
                </Box>
            );
        case "toolbar-buttongroup":
            return (
                <Row wrap>
                    <Toolbar round padding="tiny" background="surface-container">
                        <Toolbar.Item icon="edit" active={toolbarId === "edit"} onClick={() => setToolbarId("edit")}>Edit</Toolbar.Item>
                        <Toolbar.Item icon="share" active={toolbarId === "share"} onClick={() => setToolbarId("share")}>Share</Toolbar.Item>
                    </Toolbar>
                    <ButtonGroup connected>
                        <Button active={groupId === "day"} onClick={() => setGroupId("day")}>Dag</Button>
                        <Button active={groupId === "week"} onClick={() => setGroupId("week")}>Week</Button>
                    </ButtonGroup>
                </Row>
            );
        case "progress-tooltip-overlay":
            return (
                <Box>
                    <Progress value={65} max={100} />
                    <Space size="small" />
                    <Row>
                        <Progress circle wavy />
                        <Button tooltip={<Tooltip position="bottom">Tooltip voorbeeld</Tooltip>}>Hover mij</Button>
                        <Button variant="transparent" onClick={() => setOverlayOpen(true)}>Open Overlay</Button>
                    </Row>
                    <Overlay open={overlayOpen} blur="small" onClose={() => setOverlayOpen(false)} />
                </Box>
            );
        case "dialog-toast-theme":
            return (
                <Row wrap>
                    <Button onClick={() => setDialogOpen(true)}>Open &lt;Dialog&gt;</Button>
                    <Button variant="transparent" onClick={() => addToast({ text: "Toast voorbeeld!", icon: "info", type: "primary" })}>Toon Toast</Button>
                    <Button variant="transparent" icon={resolvedMode === "dark" ? "light_mode" : "dark_mode"} onClick={toggleMode}>
                        Mode: {resolvedMode}
                    </Button>
                    <Button variant="transparent" onClick={() => void setThemeColor("#6750a4")}>Paars thema</Button>
                    <Button variant="transparent" onClick={resetTheme}>Reset</Button>
                    <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
                        <Text variant="h5">Declarative Dialog</Text>
                        <Text variant="p">Sluit met Escape, klik buiten of via de knop.</Text>
                        <Row align="right"><Button onClick={() => setDialogOpen(false)}>Sluiten</Button></Row>
                    </Dialog>
                </Row>
            );
        default:
            return null;
    }
}
