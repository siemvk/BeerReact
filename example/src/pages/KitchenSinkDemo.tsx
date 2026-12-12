import { useState } from "react";
import {
    AutoNavRail,
    Badge,
    Blockquote,
    Box,
    Button,
    ButtonGroup,
    Card,
    Chip,
    Checkbox,
    Code,
    Dialog,
    Divider,
    Expansion,
    Fieldset,
    Flex,
    Footer,
    Grid,
    GridCard,
    GridItem,
    Header,
    Icon,
    IconCard,
    Input,
    List,
    Main,
    MainLayout,
    Media,
    Menu,
    NavBar,
    NavRail,
    NavTabs,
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
    TextAndIcon,
    Textarea,
    Toolbar,
    Tooltip,
    divider,
    menuHelper,
    useBeerTheme,
    useDialog,
    useToast,
    type ShapeVariant,
} from "../../../src";

const catImg =
    "https://cdn.hackclub.com/01a05816-8d0f-7c64-a740-a07a95220581/20260525_143827.jpg";

const allShapes: ShapeVariant[] = [
    "arch",
    "arrow",
    "boom",
    "bun",
    "burst",
    "circle",
    "clamshell",
    "diamond",
    "fan",
    "flower",
    "gem",
    "ghost-ish",
    "heart",
    "leaf-clover4",
    "leaf-clover8",
    "loading-indicator",
    "oval",
    "pentagon",
    "pill",
    "pixel-circle",
    "pixel-triangle",
    "puffy",
    "puffy-diamond",
    "semicircle",
    "sided-cookie4",
    "sided-cookie6",
    "sided-cookie7",
    "sided-cookie9",
    "sided-cookie12",
    "slanted",
    "soft-boom",
    "soft-burst",
    "square",
    "sunny",
    "triangle",
    "very-sunny",
];

const sampleNavItems = [
    { id: "home", icon: "home", text: "Home" },
    { id: "search", icon: "search", text: "Zoeken" },
    { id: "fav", icon: "favorite", text: "Favorieten" },
    { id: "settings", icon: "settings", text: "Instellingen" },
];

export default function KitchenSinkDemo() {
    const { pushDialog, closeDialog } = useDialog();
    const { addToast } = useToast();
    const { resolvedMode, toggleMode, setThemeColor, resetTheme } = useBeerTheme();

    const [filterChips, setFilterChips] = useState<string[]>(["m3", "react"]);
    const [inputChips, setInputChips] = useState<string[]>(["Tag 1", "Tag 2"]);
    const [checkboxA, setCheckboxA] = useState(true);
    const [checkboxB, setCheckboxB] = useState(false);
    const [radioVal, setRadioVal] = useState("opt1");
    const [switchA, setSwitchA] = useState(true);
    const [switchB, setSwitchB] = useState(false);
    const [sliderVal, setSliderVal] = useState(40);
    const [rangeMax, setRangeMax] = useState(75);
    const [selectVal, setSelectVal] = useState("a");
    const [stepperIndex, setStepperIndex] = useState(1);
    const [tabId, setTabId] = useState("home");
    const [toolbarId, setToolbarId] = useState("edit");
    const [groupId, setGroupId] = useState("day");
    const [menuOpen, setMenuOpen] = useState(false);
    const [overlayOpen, setOverlayOpen] = useState(false);
    const [declarativeDialogOpen, setDeclarativeDialogOpen] = useState(false);

    const toggleFilterChip = (id: string) => {
        setFilterChips((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const splitMenu = menuHelper({
        noWrap: true,
        menuData: [
            {
                content: "Actie 1",
                icon: "bolt",
                selected: true,
                onClick: () => addToast({ text: "Menu Actie 1", icon: "bolt" }),
            },
            {
                content: "Actie 2",
                icon: "star",
                onClick: () => addToast({ text: "Menu Actie 2", type: "primary" }),
            },
            divider,
            {
                content: "Verwijderen",
                icon: "delete",
                onClick: () => addToast({ text: "Verwijderd", type: "error", icon: "delete" }),
            },
        ],
    });

    return (
        <Box padding="small">
            <Text variant="h2" bold>Kitchen Sink — Alle Elements & Varianten</Text>
            <Text variant="p" color="secondary">
                Compleet overzicht van elke geëxporteerde BeerReact component en variant op één pagina.
            </Text>
            <Space size="medium" />

            <Grid space="medium">
                {/* 1. TEXT, CODE, BLOCKQUOTE, DIVIDER */}
                <GridCard s={12} padding background="surface-container" round="large">
                    <Text variant="h4" bold>1. Text, Code, Blockquote & Divider</Text>
                    <Space size="small" />
                    <Grid>
                        <GridItem s={12} m={6}>
                            <Text variant="h1" size="small">h1 small</Text>
                            <Text variant="h1">h1 default</Text>
                            <Text variant="h2" size="large">h2 large</Text>
                            <Text variant="h3">h3 heading</Text>
                            <Text variant="h4">h4 heading</Text>
                            <Text variant="h5">h5 heading</Text>
                            <Text variant="h6">h6 heading</Text>
                        </GridItem>
                        <GridItem s={12} m={6}>
                            <Text variant="p" size="small" lineHeight="tiny">p small + tiny-line</Text>
                            <Text variant="p" size="medium" lineHeight="medium">p medium + medium-line</Text>
                            <Text variant="p" size="large" lineHeight="extra">p large + extra-line</Text>
                            <Box direction="row" wrap padding="tiny">
                                <Text bold>bold</Text>
                                <Text italic>italic</Text>
                                <Text underline>underline</Text>
                                <Text overline>overline</Text>
                                <Text upper>upper</Text>
                                <Text lower>LOWER</Text>
                                <Text capitalize>capitalize me</Text>
                                <Text as="a" href="#links" link>link</Text>
                                <Text as="a" href="#inv" inverseLink background="inverse-surface" padding="tiny">inverseLink</Text>
                                <Text truncate width="small">Hele lange tekst die wordt afgekapt met truncate</Text>
                            </Box>
                            <Box direction="row" wrap padding="tiny">
                                <Text color="primary">primary</Text>
                                <Text color="secondary">secondary</Text>
                                <Text color="tertiary">tertiary</Text>
                                <Text color="error">error</Text>
                                <Text color="blue">blue</Text>
                                <Text color="green">green</Text>
                                <Text color="amber">amber</Text>
                            </Box>
                            <Space size="small" />
                            <Code padding="tiny">const x = "Code element";</Code>
                            <Blockquote margin="small">Blockquote element met BeerCSS styling</Blockquote>
                        </GridItem>
                    </Grid>
                    <Divider size="small" />
                    <Divider size="medium" />
                    <Divider size="large" />
                    <Box direction="row" align="middle" padding="small">
                        <Text>Links</Text>
                        <Divider vertical />
                        <Text>Midden</Text>
                        <Divider vertical />
                        <Text>Rechts</Text>
                    </Box>
                </GridCard>

                {/* 2. BOX & GLOBAL HELPERS */}
                <GridCard s={12} padding background="surface-container" round="large">
                    <Text variant="h4" bold>2. Box & Global Helpers (sharedBeerCSSProps)</Text>
                    <Space size="small" />
                    <Box direction="row" wrap padding="small">
                        <Box padding="small" elevate="no" border>elevate: no + border</Box>
                        <Box padding="small" elevate="small" background="surface">elevate: small</Box>
                        <Box padding="small" elevate="medium" background="surface">elevate: medium</Box>
                        <Box padding="small" elevate="large" background="surface">elevate: large</Box>
                        <Box padding="small" shadow>shadow</Box>
                        <Box padding="small" shadow="left">left-shadow</Box>
                        <Box padding="small" shadow="top">top-shadow</Box>
                        <Box padding="small" blur="small">blur: small</Box>
                        <Box padding="small" blur="large">blur: large</Box>
                    </Box>
                    <Space size="small" />
                    <Box direction="row" wrap padding="small">
                        <Box padding="small" background="primary" round>round</Box>
                        <Box padding="small" background="secondary" round="no">no-round</Box>
                        <Box padding="small" background="tertiary" round="small">small-round</Box>
                        <Box padding="small" background="primary-container" round="large">large-round</Box>
                        <Box padding="small" background="secondary-container" round="left">left-round</Box>
                        <Box padding="small" background="tertiary-container" round="right">right-round</Box>
                        <Box padding="small" background="error-container" round="top">top-round</Box>
                        <Box padding="small" background="blue3" round="bottom">bottom-round</Box>
                    </Box>
                    <Space size="small" />
                    <Box direction="row" wrap padding="small" align="middle">
                        <Box padding="small" background="fill" opacity="small">opacity: small</Box>
                        <Box padding="small" background="fill" opacity="medium">opacity: medium</Box>
                        <Box padding="small" background="fill" opacity="large">opacity: large</Box>
                        <Box padding="small" background="primary" ripple>ripple</Box>
                        <Box padding="small" background="secondary" ripple="fast">fast-ripple</Box>
                        <Box padding="small" background="tertiary" ripple="slow">slow-ripple</Box>
                        <Box padding="small" border borderColor="red" textColor="red">borderColor + textColor</Box>
                        <Box padding="tiny" background="surface-container-high" zoom="small" margin="small">
                            <Icon name="star" size="tiny" />
                        </Box>
                    </Box>
                </GridCard>

                {/* 3. BUTTONS, SPLITBUTTON & TOOLTIPS */}
                <GridCard s={12} padding background="surface-container" round="large">
                    <Text variant="h4" bold>3. Button, SplitButton & Tooltip</Text>
                    <Space size="small" />
                    <Box direction="row" wrap align="middle">
                        <Button>Default</Button>
                        <Button variant="primary" icon="add">Primary</Button>
                        <Button variant="transparent" icon="edit">Transparent</Button>
                        <Button variant="link">Link</Button>
                        <Button variant="chip" icon="tag">Chip variant</Button>
                        <Button active>Active</Button>
                        <Button disabled>Disabled</Button>
                        <Button vertical icon="cloud_upload">Vertical</Button>
                        <Button responsive>Responsive</Button>
                    </Box>
                    <Space size="small" />
                    <Box direction="row" wrap align="middle">
                        <Button size="small">Small</Button>
                        <Button size="medium">Medium</Button>
                        <Button size="large">Large</Button>
                        <Button size="extra">Extra</Button>
                        <Button shape="circle" icon="favorite" />
                        <Button shape="square" icon="bookmark" />
                        <Button round="no">no-round</Button>
                        <Button round="left">left-round</Button>
                        <Button round="right">right-round</Button>
                        <Button round="top">top-round</Button>
                        <Button round="bottom">bottom-round</Button>
                    </Box>
                    <Space size="small" />
                    <Box direction="row" wrap align="middle">
                        <Button ripple>Ripple</Button>
                        <Button ripple="fast">Fast Ripple</Button>
                        <Button ripple="slow">Slow Ripple</Button>
                        <Button fab icon="add" />
                        <Button fab shape="square" icon="edit" />
                        <Button extendedFab icon="navigation">Extended FAB</Button>
                        <SplitButton icon="send" menu={splitMenu} onClick={() => addToast({ text: "SplitButton hoofdactie" })}>
                            SplitButton
                        </SplitButton>
                    </Box>
                    <Space size="small" />
                    <Box direction="row" wrap align="middle">
                        <Button tooltip={<Tooltip position="top">Tooltip Top</Tooltip>}>Hover Top</Button>
                        <Button tooltip={<Tooltip position="bottom">Tooltip Bottom</Tooltip>}>Hover Bottom</Button>
                        <Button tooltip={<Tooltip position="left">Tooltip Left</Tooltip>}>Hover Left</Button>
                        <Button tooltip={<Tooltip position="right">Tooltip Right</Tooltip>}>Hover Right</Button>
                        <Button
                            variant="transparent"
                            tooltip={
                                <Tooltip rich position="bottom">
                                    <Text variant="h6" bold>Rich Tooltip</Text>
                                    <Text variant="p" size="small">Uitgebreide uitleg in een rich tooltip.</Text>
                                </Tooltip>
                            }
                        >
                            Rich Tooltip
                        </Button>
                    </Box>
                </GridCard>

                {/* 4. CHIPS & BADGES */}
                <GridCard s={12} m={6} padding background="surface-container" round="large">
                    <Text variant="h4" bold>4. Chip (alle varianten)</Text>
                    <Space size="small" />
                    <Box direction="row" wrap align="middle">
                        <Chip size="small">Small (default)</Chip>
                        <Chip size="medium" icon="star">Medium</Chip>
                        <Chip size="large" fill round>Large Fill Round</Chip>
                        <Chip as="a" href="#chip-link" icon="link">Link Chip</Chip>
                    </Box>
                    <Space size="small" />
                    <Box direction="row" wrap>
                        {["m3", "react", "beercss", "ts"].map((id) => {
                            const sel = filterChips.includes(id);
                            return (
                                <Chip
                                    key={id}
                                    selected={sel}
                                    icon={sel ? "done" : undefined}
                                    onClick={() => toggleFilterChip(id)}
                                >
                                    {id}
                                </Chip>
                            );
                        })}
                    </Box>
                    <Space size="small" />
                    <Box direction="row" wrap>
                        {inputChips.map((tag) => (
                            <Chip
                                key={tag}
                                round
                                avatar={<Media src={catImg} alt={tag} responsive />}
                                trailingIcon="close"
                                onTrailingIconClick={() =>
                                    setInputChips((prev) => prev.filter((t) => t !== tag))
                                }
                            >
                                {tag}
                            </Chip>
                        ))}
                    </Box>
                </GridCard>

                <GridCard s={12} m={6} padding background="surface-container" round="large">
                    <Text variant="h4" bold>5. Badge (alle varianten)</Text>
                    <Space size="small" />
                    <Box direction="row" wrap align="middle" padding="small">
                        <Button shape="circle"><Icon name="notifications" /><Badge>3</Badge></Button>
                        <Button shape="circle"><Icon name="mail" /><Badge min position="top-right" /></Button>
                        <Button shape="circle"><Icon name="chat" /><Badge position="bottom-left" background="primary">9+</Badge></Button>
                        <Button shape="circle" variant="transparent"><Icon name="shopping_cart" /><Badge border shape="square">12</Badge></Button>
                        <Button shape="circle" variant="transparent"><Icon name="person" /><Badge shape="circle" background="tertiary">1</Badge></Button>
                    </Box>
                    <Space size="small" />
                    <Box direction="row" wrap align="middle">
                        <Badge inline>Default Inline</Badge>
                        <Badge inline background="primary">Primary</Badge>
                        <Badge inline background="secondary">Secondary</Badge>
                        <Badge inline border>Border</Badge>
                        <Badge inline shape="square" background="tertiary">Square</Badge>
                        <Badge inline min />
                    </Box>
                </GridCard>

                {/* 6. CARDS, ICONCARD, STYLEDICON */}
                <GridCard s={12} padding background="surface-container" round="large">
                    <Text variant="h4" bold>6. Card, IconCard & StyledIcon</Text>
                    <Space size="small" />
                    <Grid>
                        <GridItem s={12} m={4}>
                            <Card padding="medium" elevate="small">
                                <Text variant="h6">Default Card (elevate="small")</Text>
                                <Text variant="p" color="secondary">Standaard card variant.</Text>
                            </Card>
                        </GridItem>
                        <GridItem s={12} m={4}>
                            <Card padding="medium" background="primary-container" round="large">
                                <Text variant="h6">Primary Container</Text>
                                <Text variant="p">Met background en round.</Text>
                            </Card>
                        </GridItem>
                        <GridItem s={12} m={4}>
                            <Card padding="medium" background="secondary-container">
                                <Text variant="h6">Secondary Container</Text>
                                <Text variant="p">Tonal container.</Text>
                            </Card>
                        </GridItem>
                        <GridItem s={12} m={4}>
                            <Card padding="medium" background="tertiary-container" elevate="large">
                                <Text variant="h6">Tertiary Container</Text>
                                <Text variant="p">Large elevate.</Text>
                            </Card>
                        </GridItem>
                        <GridItem s={12} m={4}>
                            <IconCard icon="star" text="IconCard (deprecated)" />
                        </GridItem>
                        <GridItem s={12} m={4}>
                            <Card padding="medium" background="surface-container-high">
                                <Text variant="h6">StyledIcon varianten</Text>
                                <Box direction="row" padding="small">
                                    <StyledIcon icon="home" shape="square" fill />
                                    <StyledIcon icon="home" shape="circle" fill={false} />
                                    <StyledIcon icon="star" shape="square" round fill />
                                </Box>
                            </Card>
                        </GridItem>
                    </Grid>
                </GridCard>

                {/* 7. SHAPES & MEDIA */}
                <GridCard s={12} padding background="surface-container" round="large">
                    <Text variant="h4" bold>7. Shape (alle 36) & Media (img / svg / video)</Text>
                    <Space size="small" />
                    <Box direction="row" wrap>
                        {allShapes.map((variant) => (
                            <Box key={variant} align="center" width="auto" padding="tiny">
                                <Shape shape={variant} size="medium" />
                                <Text size="small">{variant}</Text>
                            </Box>
                        ))}
                    </Box>
                    <Divider size="medium" />
                    <Text variant="h6">Shape animaties & Media varianten</Text>
                    <Space size="small" />
                    <Box direction="row" wrap align="middle">
                        <Shape shape="loading-indicator" size="medium" rotate="fast"><Icon name="bolt" /></Shape>
                        <Shape shape="flower" size="large" rotate="slow" background="tertiary-container" textColor="tertiary"><Icon name="star" fill /></Shape>
                        <Media src={catImg} alt="Tiny" size="tiny" shape="circle" />
                        <Media src={catImg} alt="Small" size="small" shape="circle" />
                        <Media src={catImg} alt="Medium" size="medium" round />
                        <Media src={catImg} alt="Large" size="large" shape="square" />
                        <Media src={catImg} alt="Extra" size="extra" shape="flower" />
                        <Media src={catImg} alt="Arch" size="large" shape="arch" />
                        <Media src={catImg} alt="Heart" size="large" shape="heart" />
                        <Media src={catImg} alt="Sunny" size="large" shape="sunny" rotate />
                        <Media as="svg" size="large" textColor="primary" viewBox="0 0 24 24">
                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                        </Media>
                    </Box>
                    <Space size="small" />
                    <Grid>
                        <GridItem s={12} m={6}>
                            <Media src={catImg} alt="Responsive banner" responsive size="small" round />
                        </GridItem>
                        <GridItem s={12} m={6}>
                            <Media as="video" controls muted playsInline responsive size="small" round poster={catImg} />
                        </GridItem>
                    </Grid>
                </GridCard>

                {/* 8. PROGRESS & LIST */}
                <GridCard s={12} m={6} padding background="surface-container" round="large">
                    <Text variant="h4" bold>8. Progress</Text>
                    <Space size="small" />
                    <Box direction="column" padding="tiny">
                        <Progress />
                        <Progress value={65} max={100} />
                        <Progress wavy />
                        <Progress wavy value={45} max={100} />
                        <Box direction="row" align="middle" padding="small">
                            <Progress circle />
                            <Progress circle value={75} max={100} />
                            <Progress circle wavy />
                            <Progress circle wavy value={60} max={100} />
                        </Box>
                    </Box>
                </GridCard>

                <GridCard s={12} m={6} padding background="surface-container" round="large">
                    <Text variant="h4" bold>9. List & TextAndIcon</Text>
                    <Space size="small" />
                    <List border space="small">
                        <li>
                            <TextAndIcon icon="folder">Item 1 (TextAndIcon met icoon)</TextAndIcon>
                        </li>
                        <li>
                            <TextAndIcon icon="description">Item 2</TextAndIcon>
                        </li>
                        <li>
                            <TextAndIcon>Item 3 (alleen tekst)</TextAndIcon>
                        </li>
                    </List>
                </GridCard>

                {/* 10. FORM ITEMS */}
                <GridCard s={12} padding background="surface-container" round="large">
                    <Text variant="h4" bold>10. Form Items (Input, Textarea, Select, Checkbox, Radio, Switch, Slider, Fieldset)</Text>
                    <Space size="small" />
                    <Grid>
                        <GridItem s={12} m={6}>
                            <Input label="Bordered Input (default)" iconPrefix="person" placeholder="Naam" />
                            <Space size="small" />
                            <Input label="Filled Borderless Round" border={false} fill round iconSuffix="search" />
                            <Space size="small" />
                            <Input label="Invalid Input" invalid output="Verplicht veld" defaultValue="Fout" />
                            <Space size="small" />
                            <Input type="file" label="Bestand kiezen" iconPrefix="upload_file" />
                        </GridItem>
                        <GridItem s={12} m={6}>
                            <Textarea label="Textarea (auto-size)" iconPrefix="edit_note" placeholder="Typ iets..." />
                            <Space size="small" />
                            <Textarea label="Textarea Filled (3 rows)" border={false} fill round rows={3} />
                            <Space size="small" />
                            <Select
                                label="Select optie"
                                value={selectVal}
                                onChange={(e) => setSelectVal(e.target.value)}
                            >
                                <option value="a">Optie A</option>
                                <option value="b">Optie B</option>
                                <option value="c">Optie C</option>
                            </Select>
                        </GridItem>
                        <GridItem s={12} m={6}>
                            <Fieldset legend="Checkboxes & Radios">
                                <Checkbox checked={checkboxA} onChange={(e) => setCheckboxA(e.target.checked)}>
                                    Checked
                                </Checkbox>
                                <Checkbox size="large" checked={checkboxB} onChange={(e) => setCheckboxB(e.target.checked)}>
                                    Large Unchecked
                                </Checkbox>
                                <Checkbox disabled>Disabled</Checkbox>
                                <Divider size="small" />
                                <Radio name="ksRadio" value="opt1" checked={radioVal === "opt1"} onChange={() => setRadioVal("opt1")}>
                                    Radio 1
                                </Radio>
                                <Radio name="ksRadio" value="opt2" checked={radioVal === "opt2"} onChange={() => setRadioVal("opt2")}>
                                    Radio 2
                                </Radio>
                                <Radio name="ksRadio" value="opt3" disabled>
                                    Radio Disabled
                                </Radio>
                            </Fieldset>
                        </GridItem>
                        <GridItem s={12} m={6}>
                            <Box direction="row" align="middle" padding="small">
                                <Switch checked={switchA} onChange={(e) => setSwitchA(e.target.checked)} />
                                <Switch icon={switchB ? "check" : "close"} checked={switchB} onChange={(e) => setSwitchB(e.target.checked)} />
                                <Switch disabled />
                            </Box>
                            <Space size="small" />
                            <Text variant="p" size="small">Slider ({sliderVal}) met tooltip & icon:</Text>
                            <Slider
                                value={sliderVal}
                                min={0}
                                max={100}
                                icon="volume_up"
                                tooltip={`${sliderVal}%`}
                                onChange={setSliderVal}
                            />
                            <Space size="small" />
                            <Text variant="p" size="small">Dual-thumb Slider ({sliderVal} – {rangeMax}):</Text>
                            <Slider
                                value={[sliderVal, rangeMax]}
                                min={0}
                                max={100}
                                onChange={([min, max]) => {
                                    setSliderVal(min);
                                    setRangeMax(max);
                                }}
                            />
                            <Space size="small" />
                            <Box direction="row" align="middle" height="small">
                                <Slider vertical value={sliderVal} min={0} max={100} onChange={setSliderVal} />
                            </Box>
                        </GridItem>
                    </Grid>
                </GridCard>

                {/* 11. TABLE */}
                <GridCard s={12} padding background="surface-container" round="large">
                    <Text variant="h4" bold>11. Table (scrollable + stickyHeader + maxHeight)</Text>
                    <Space size="small" />
                    <Table border stripes stickyHeader maxHeight={180}>
                        <thead>
                            <tr>
                                <th>Element</th>
                                <th>Variant</th>
                                <th className="min">Badge</th>
                            </tr>
                        </thead>
                        <tbody>
                            {["Table", "Text", "Chip", "Badge", "Shape", "Media", "Divider", "GridCard"].map((el) => (
                                <tr key={el}>
                                    <td>{el}</td>
                                    <td>Full BeerProps</td>
                                    <td className="min"><Badge inline background="primary">OK</Badge></td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </GridCard>

                {/* 12. NAVIGATION & STEPPERS & FLEX */}
                <GridCard s={12} padding background="surface-container" round="large">
                    <Text variant="h4" bold>12. NavTabs, Tabs, NavBar, NavRail, AutoNavRail, Steppers & Flex</Text>
                    <Space size="small" />
                    <Text variant="h6">Tabs (default max & min)</Text>
                    <Tabs
                        selectedId={tabId}
                        onSelect={setTabId}
                        items={sampleNavItems}
                    />
                    <Space size="small" />
                    <Tabs
                        min
                        selectedId={tabId}
                        onSelect={setTabId}
                        items={sampleNavItems}
                    />
                    <Space size="small" />
                    <Text variant="h6">NavTabs</Text>
                    <NavTabs items={sampleNavItems} />
                    <Space size="small" />
                    <Text variant="h6">Steppers (interactief)</Text>
                    <Steppers
                        selectedId={stepperIndex}
                        onSelect={setStepperIndex}
                        align="center"
                        items={[
                            { text: "Stap 1" },
                            { text: "Stap 2", icon: "edit" },
                            { text: "Stap 3", icon: "check" },
                        ]}
                    />
                    <Box direction="row" padding="small">
                        <Button size="small" onClick={() => setStepperIndex((s) => Math.max(0, s - 1))}>Vorige</Button>
                        <Button size="small" onClick={() => setStepperIndex((s) => Math.min(2, s + 1))}>Volgende</Button>
                    </Box>
                    <Space size="small" />
                    <Text variant="h6">NavBar (top & spread) & Flex (deprecated)</Text>
                    <NavBar position="top" hideOnBigScreen={false} spread items={sampleNavItems} style={{ position: "relative" }} />
                    <Space size="small" />
                    <Flex directions="row" align="center" padding="small" border>
                        <Button size="small">Flex Item 1</Button>
                        <Button size="small">Flex Item 2</Button>
                    </Flex>
                    <Space size="small" />
                    <Text variant="h6">NavRail & AutoNavRail preview</Text>
                    <Box direction="row" border round="small" scroll style={{ minHeight: "240px" }}>
                        <AutoNavRail
                            navConfig={{
                                position: "left",
                                hideOnMobile: false,
                                initialMenuOpen: false,
                                items: sampleNavItems,
                                style: { position: "relative" },
                            }}
                        >
                            <Box padding="medium">
                                <Text variant="p">Content naast AutoNavRail / NavRail</Text>
                            </Box>
                        </AutoNavRail>
                        <NavRail
                            position="right"
                            hideOnMobile={false}
                            initialMenuOpen={false}
                            items={sampleNavItems}
                            style={{ position: "relative" }}
                        />
                    </Box>
                </GridCard>

                {/* 13. PROVIDERS: DIALOGS, TOASTS & THEMING */}
                <GridCard s={12} padding background="surface-container" round="large">
                    <Text variant="h4" bold>13. Providers (useDialog, Declarative Dialog, Multi-Toast & useBeerTheme)</Text>
                    <Space size="small" />
                    <Row wrap>
                        <Button
                            onClick={() =>
                                pushDialog({
                                    content: (
                                        <Box padding="medium">
                                            <Text variant="h5">Center Dialog</Text>
                                            <Text variant="p">Geopend via useDialog().</Text>
                                            <Row align="right">
                                                <Button onClick={() => closeDialog()}>Sluiten</Button>
                                            </Row>
                                        </Box>
                                    ),
                                })
                            }
                        >
                            Dialog (center)
                        </Button>
                        <Button variant="transparent" onClick={() => setDeclarativeDialogOpen(true)}>
                            Declarative &lt;Dialog&gt;
                        </Button>
                        <Button
                            variant="transparent"
                            onClick={() =>
                                pushDialog({
                                    max: true,
                                    content: (
                                        <Box padding="medium">
                                            <Text variant="h5">Fullscreen Dialog (max)</Text>
                                            <Button onClick={() => closeDialog()}>Sluiten</Button>
                                        </Box>
                                    ),
                                })
                            }
                        >
                            Dialog (max)
                        </Button>
                        {(["left", "right", "top", "bottom"] as const).map((position) => (
                            <Button
                                key={position}
                                variant="transparent"
                                onClick={() =>
                                    pushDialog({
                                        position,
                                        content: (
                                            <Box padding="medium">
                                                <Text variant="h5">Dialog ({position})</Text>
                                                <Button onClick={() => closeDialog()}>Sluiten</Button>
                                            </Box>
                                        ),
                                    })
                                }
                            >
                                Dialog ({position})
                            </Button>
                        ))}
                    </Row>
                    <Dialog open={declarativeDialogOpen} onClose={() => setDeclarativeDialogOpen(false)}>
                        <Text variant="h5">Declarative &lt;Dialog&gt;</Text>
                        <Text variant="p">Beheerd via open/onClose props.</Text>
                        <Row align="right">
                            <Button onClick={() => setDeclarativeDialogOpen(false)}>Sluiten</Button>
                        </Row>
                    </Dialog>
                    <Space size="small" />
                    <Row wrap>
                        {(["", "primary", "secondary", "tertiary", "error"] as const).map((type) => (
                            <Button
                                key={type || "default"}
                                onClick={() =>
                                    addToast({
                                        text: `Toast (${type || "default"})`,
                                        type,
                                        icon: "info",
                                        action: {
                                            label: "OK",
                                            onClick: () => {},
                                        },
                                    })
                                }
                            >
                                Toast ({type || "default"})
                            </Button>
                        ))}
                    </Row>
                    <Space size="small" />
                    <Row wrap align="middle">
                        <Button icon={resolvedMode === "dark" ? "light_mode" : "dark_mode"} onClick={toggleMode}>
                            Mode: {resolvedMode}
                        </Button>
                        <Button variant="transparent" onClick={() => void setThemeColor("#6750a4")}>Theme: Purple</Button>
                        <Button variant="transparent" onClick={() => void setThemeColor("#006e1c")}>Theme: Green</Button>
                        <Button variant="transparent" onClick={resetTheme}>Reset Theme</Button>
                    </Row>
                </GridCard>

                {/* 14. NIEUWE ELEMENTS: ROW, TOOLBAR, BUTTONGROUP, MENU, EXPANSION, OVERLAY, MAINLAYOUT */}
                <GridCard s={12} padding background="surface-container" round="large">
                    <Text variant="h4" bold>14. Row, Toolbar, ButtonGroup, Menu, Expansion, Overlay & MainLayout</Text>
                    <Space size="small" />
                    <Row wrap>
                        <Toolbar elevate="small" background="surface-container" round padding="tiny">
                            <Toolbar.Item
                                icon="edit"
                                active={toolbarId === "edit"}
                                onClick={() => setToolbarId("edit")}
                            >
                                Bewerken
                            </Toolbar.Item>
                            <Toolbar.Item
                                icon="share"
                                active={toolbarId === "share"}
                                onClick={() => setToolbarId("share")}
                            >
                                Delen
                            </Toolbar.Item>
                            <Toolbar.Item
                                icon="delete"
                                active={toolbarId === "delete"}
                                onClick={() => setToolbarId("delete")}
                            >
                                Verwijderen
                            </Toolbar.Item>
                        </Toolbar>
                        <ButtonGroup connected>
                            {["day", "week", "month"].map((g) => (
                                <Button key={g} active={groupId === g} onClick={() => setGroupId(g)}>
                                    {g}
                                </Button>
                            ))}
                        </ButtonGroup>
                        <Menu
                            open={menuOpen}
                            noWrap
                            onClose={() => setMenuOpen(false)}
                            anchor={
                                <Button onClick={() => setMenuOpen((o) => !o)}>JSX &lt;Menu&gt;</Button>
                            }
                        >
                            <Menu.Item icon="bolt" selected>Optie 1</Menu.Item>
                            <Menu.Item icon="star">Optie 2</Menu.Item>
                            <Menu.Divider />
                            <Menu.Item icon="close">Sluiten</Menu.Item>
                        </Menu>
                        <Button variant="transparent" onClick={() => setOverlayOpen(true)}>Open Overlay</Button>
                        <Overlay open={overlayOpen} blur="small" onClose={() => setOverlayOpen(false)} />
                    </Row>
                    <Space size="small" />
                    <Expansion
                        border
                        round="small"
                        padding="small"
                        summary={
                            <Row>
                                <Icon name="expand_more" />
                                <Text bold>Expansion / Details</Text>
                            </Row>
                        }
                    >
                        <Text variant="p" color="secondary">Uitgeklapte inhoud via &lt;Expansion&gt;.</Text>
                    </Expansion>
                    <Space size="small" />
                    <MainLayout style={{ minHeight: "180px", border: "1px solid var(--outline-variant)" }}>
                        <Header background="surface-container">
                            <Row>
                                <Text variant="h6" style={{ flex: 1 }}>MainLayout Header</Text>
                                <Badge inline>Demo</Badge>
                            </Row>
                        </Header>
                        <Main padding="small">
                            <Text variant="p" color="secondary">MainLayout Main content area</Text>
                        </Main>
                        <Footer background="surface-container-low">
                            <Text size="small" color="secondary">MainLayout Footer</Text>
                        </Footer>
                    </MainLayout>
                </GridCard>
            </Grid>
        </Box>
    );
}
