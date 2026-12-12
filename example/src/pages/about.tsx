import { useNavigate } from "react-router-dom";
import {
    Box,
    Button,
    Grid,
    GridCard,
    Media,
    Row,
    Shape,
    Space,
    StyledIcon,
    Text,
} from "../../../src";

export default function About() {
    const navigate = useNavigate();

    return (
        <Box padding="small">
            <Box align="center" padding="medium">
                <Row direction="column" align={"center"}>
                    <Shape shape="flower" size="large" rotate >
                        <Media
                            src="https://cdn.hackclub.com/01a05816-8d0f-7c64-a740-a07a95220581/20260525_143827.jpg"
                            alt="My cat"
                            style={{ width: 96, height: 96, objectFit: "cover" }}
                        />
                    </Shape>
                </Row>
                <Space size="small" />
                <Text variant="h2">BeerReact</Text>
                <Text variant="p" size="large" color="secondary">
                    typed Material 3 React components built on BeerCSS.
                </Text>
                <Space size="small" />
                <Row align="center" wrap>
                    <Button variant="primary" icon="menu_book" onClick={() => navigate("/docs/box")}>
                        Documentatie
                    </Button>
                    <Button variant="transparent" icon="apps" onClick={() => navigate("/kitchen-sink")}>
                        Alle Componenten
                    </Button>
                </Row>
            </Box>

            <Space size="medium" />

            <Grid space="medium">
                <GridCard s={12} m={6} padding background="surface-container">
                    <StyledIcon icon="code" />
                    <Space size="tiny" />
                    <Text variant="h5">Typesafe</Text>
                    <Text variant="p" color="secondary">
                        All components are written in TypeScript, so you get full type safety and autocompletion out of the box.
                    </Text>
                </GridCard>
                <GridCard s={12} m={6} padding background="surface-container" >
                    <StyledIcon icon="bolt" />
                    <Space size="tiny" />
                    <Text variant="h5">Lightweight</Text>
                    <Text variant="p" color="secondary">
                        BeerReact is a thin, expressive wrapper around BeerCSS with minimal runtime overhead so your app stays fast.
                    </Text>
                </GridCard>
                <GridCard s={12} m={6} padding background="surface-container">
                    <StyledIcon icon="brush" />
                    <Space size="tiny" />
                    <Text variant="h5">Customizable</Text>
                    <Text variant="p" color="secondary">
                        Every component supports Material 3 theming and 30 shared BeerCSS layout and surface props.
                    </Text>
                </GridCard>
                <GridCard s={12} m={6} padding background="surface-container" >
                    <StyledIcon icon="open_in_new" />
                    <Space size="tiny" />
                    <Text variant="h5">Open Source</Text>
                    <Text variant="p" color="secondary">
                        BeerReact is open source, modular, and easy to extend with your own custom compositions.
                    </Text>
                </GridCard>
            </Grid>
            {
                //            <Grid>
                //                <Row background="surface-container" padding height="small" gridMedium={6}>
                //                    <Space />
                //                    <Media
                //                        src="https://cdn.hackclub.com/01a05816-8d0f-7c64-a740-a07a95220581/20260525_143827.jpg"
                //                        alt="My cat"
                //                        shape="square"
                //                        style={{ width: 128, height: 128, objectFit: "cover" }}
                //                    />
                //                    <Space />
                //                    <Row direction="column" align={["middle"]} >
                //                        <Text variant="h2" width="responsive">BeerReact</Text>
                //                        <Text color="secondary" width="responsive">Use BeerCss without having to remember classNames</Text>
                //                    </Row>
                //                </Row>
                //            </Grid>
            }

            <Space size="medium" />
            <Text variant="p" size="small" color="secondary" align="center">
                And it&apos;s the only one to feature my cat!
            </Text>
        </Box>
    );
}
