import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    Badge,
    Box,
    Button,
    Code,
    Grid,
    GridCard,
    GridItem,
    Icon,
    Row,
    Select,
    Space,
    Table,
    Text,
    useToast,
} from "../../../src";
import { COMPONENT_DOCS, SHARED_BEER_PROPS } from "./docsData";
import { ElementPreview } from "./ElementPreview";

export default function DocsPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { addToast } = useToast();

    const activeIndex = useMemo(() => {
        const idx = COMPONENT_DOCS.findIndex((d) => d.id === id);
        return idx >= 0 ? idx : 0;
    }, [id]);

    const doc = COMPONENT_DOCS[activeIndex];
    const prevDoc = activeIndex > 0 ? COMPONENT_DOCS[activeIndex - 1] : null;
    const nextDoc =
        activeIndex < COMPONENT_DOCS.length - 1 ? COMPONENT_DOCS[activeIndex + 1] : null;

    const copySnippet = () => {
        navigator.clipboard.writeText(doc.example);
        addToast({ text: `${doc.name} voorbeeld gekopieerd`, icon: "content_copy", type: "primary" });
    };

    return (
        <Box padding="small">
            <Grid space="medium">
                {/* Mobile element selector */}
                <GridItem s={12} displayOn="s">
                    <Select
                        label="Kies element"
                        value={doc.id}
                        onChange={(e) => navigate(`/docs/${e.target.value}`)}
                    >
                        {COMPONENT_DOCS.map((item) => (
                            <option key={item.id} value={item.id}>
                                {item.name}
                            </option>
                        ))}
                    </Select>
                </GridItem>

                {/* Hero Header */}
                {/* Live Preview */}
                <GridCard s={12} padding background="surface-container">
                    <Row space="tiny" align="middle">
                        <Icon name={doc.icon} textColor="primary" />
                        <Text variant="h6" style={{ flex: 1 }}>
                            Live Preview
                        </Text>
                    </Row>
                    <Space size="small" />
                    <Box padding="large" background="surface">
                        <ElementPreview id={doc.id} />
                    </Box>
                </GridCard>

                {/* Code Example */}
                <GridCard s={12} padding background="surface-container">
                    <Row align="middle">
                        <Icon name="code" textColor="primary" />
                        <Text variant="h6" style={{ flex: 1 }}>
                            Voorbeeld
                        </Text>
                        <Button
                            size="small"
                            variant="transparent"
                            icon="content_copy"
                            onClick={copySnippet}
                        >
                            Kopieer
                        </Button>
                    </Row>
                    <pre className="no-round">
                        <code>{doc.example}</code>
                    </pre>
                </GridCard>

                {/* Element Props */}
                <GridCard s={12} padding background="surface-container">
                    <Row space="tiny" align="middle">
                        <Icon name="tune" textColor="primary" />
                        <Text variant="h6" style={{ flex: 1 }}>
                            Props
                        </Text>
                        <Badge inline background="surface-container-high">
                            {doc.props.length}
                        </Badge>
                    </Row>
                    <Space size="small" />
                    <Table stripes>
                        <thead>
                            <tr>
                                <th>Prop</th>
                                <th>Type</th>
                                <th className="min">Default</th>
                                <th>Beschrijving</th>
                            </tr>
                        </thead>
                        <tbody>
                            {doc.props.map((prop) => (
                                <tr key={prop.name}>
                                    <td><Code>{prop.name}</Code></td>
                                    <td><Text size="small">{prop.type}</Text></td>
                                    <td className="min">
                                        <Text size="small" color="secondary">
                                            {prop.defaultValue ?? "—"}
                                        </Text>
                                    </td>
                                    <td>
                                        <Text size="small" color="secondary">
                                            {prop.description}
                                        </Text>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </GridCard>

                {/* Full sharedBeerCSSProps table on Box page */}
                {doc.id === "box" && (
                    <GridCard s={12} padding background="surface-container">
                        <Row space="tiny" align="middle">
                            <Icon name="dataset" textColor="primary" />
                            <Text variant="h6" style={{ flex: 1 }}>
                                Globale sharedBeerCSSProps
                            </Text>
                            <Badge inline background="surface-container-high">
                                {SHARED_BEER_PROPS.length}
                            </Badge>
                        </Row>
                        <Text variant="p" size="small" color="secondary">
                            Al deze props werken op Box én op alle andere BeerReact-componenten.
                        </Text>
                        <Space size="small" />
                        <Table stripes stickyHeader maxHeight={360}>
                            <thead>
                                <tr>
                                    <th>Prop</th>
                                    <th>Type / Waarden</th>
                                    <th>Beschrijving</th>
                                </tr>
                            </thead>
                            <tbody>
                                {SHARED_BEER_PROPS.map((prop) => (
                                    <tr key={prop.name}>
                                        <td><Code>{prop.name}</Code></td>
                                        <td><Text size="small">{prop.type}</Text></td>
                                        <td>
                                            <Text size="small" color="secondary">
                                                {prop.description}
                                            </Text>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </GridCard>
                )}

                {/* Prev / Next Navigation */}
                <GridItem s={12}>
                    <Row>
                        {prevDoc ? (
                            <Button
                                variant="transparent"
                                icon="arrow_back"
                                onClick={() => navigate(`/docs/${prevDoc.id}`)}
                            >
                                {prevDoc.name}
                            </Button>
                        ) : (
                            <Box />
                        )}
                        <Box style={{ flex: 1 }} />
                        {nextDoc && (
                            <Button
                                variant="transparent"
                                onClick={() => navigate(`/docs/${nextDoc.id}`)}
                            >
                                <Text>{nextDoc.name}</Text>
                                <Icon name="arrow_forward" />
                            </Button>
                        )}
                    </Row>
                </GridItem>
            </Grid>
        </Box>
    );
}
