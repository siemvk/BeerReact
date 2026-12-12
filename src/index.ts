import React from "react";
import "beercss";
import "material-dynamic-colors";
import { sharedBeerCSSProps, splitBeerProps } from "./beerSharedProps";

// form items
export { Checkbox, type CheckboxProps } from "./formItems/checkbox/checkbox"
export { Input, type InputProps } from "./formItems/input/input"
export { Radio, type RadioProps } from "./formItems/radio/radio"
export { Switch, type SwitchProps } from "./formItems/switch/switch"
export { Select, type SelectProps } from "./formItems/select/select"
export { Fieldset, type FieldsetProps } from "./formItems/fieldset/fieldset"
export {
    Slider,
    type SliderProps,
    type SingleSliderProps,
    type RangeSliderProps,
} from "./formItems/slider/slider"
export { Textarea, type TextareaProps } from "./formItems/textarea/textarea"

// helpers
export { Tooltip, type TooltipProps, type TooltipPosition } from "./helpers/tooltip"
export { AutoNavRail, type AutoNavRailProps } from "./helpers/smartNavRail"
export { Space, type SpaceProps, type SpaceSize } from "./helpers/space"
export { TextAndIcon, type TextIconProps } from "./helpers/textAndIcon"
export { menuHelper, type menuHelperProps, type menuItem, type MenuPosition, divider } from "./helpers/menu"

// providers
export { default as BeerProviders, type BeerProvidersProps } from "./providers/beerProviders";
export {
    BeerThemeContext,
    BeerThemeProvider,
    useBeerTheme,
    type BeerThemeContextType,
    type BeerThemeProviderProps,
    type ThemeMode,
    type ResolvedThemeMode,
    type ThemeColorSource,
} from "./providers/theme";
export {
    Dialog,
    DialogContext,
    DialogProvider,
    useDialog,
    type DialogProps,
    type DialogData,
    type DialogContextType,
    type DialogPosition,
    type DialogSize,
} from "./providers/dialog";
export {
    ToastProvider,
    ToastContext,
    useToast,
    type ToastData,
    type ToastItem,
    type ToastType,
    type ToastContextType,
} from "./providers/toast";

// others
export { Badge, type BadgeProps, type BadgeOwnProps, type BadgePosition } from "./Badge/Badge";
export { Box, type BoxProps, type BoxOwnProps } from "./Box/Box";
export { Chip, type ChipProps, type ChipOwnProps, type ChipSize } from "./Chip/Chip";
export {
    Shape,
    type ShapeProps,
    type ShapeOwnProps,
    type ShapeVariant,
} from "./Shape/Shape";
export { Expansion, type ExpansionProps } from "./Expansion/Expansion";
export {
    MainLayout,
    Main,
    Header,
    Footer,
    type MainLayoutProps,
    type MainProps,
    type HeaderProps,
    type FooterProps,
} from "./Layout/MainLayout";
export {
    Menu,
    MenuItem,
    MenuDivider,
    type MenuProps,
    type MenuItemProps,
} from "./Menu/Menu";
export { Overlay, type OverlayProps } from "./Overlay/Overlay";
export { Row, type RowProps, type RowOwnProps } from "./Row/Row";
export {
    Toolbar,
    ToolbarItem,
    ButtonGroup,
    type ToolbarProps,
    type ToolbarItemProps,
    type ButtonGroupProps,
} from "./Toolbar/Toolbar";
export {
    Grid,
    GridItem,
    type GridProps,
    type GridOwnProps,
    type GridItemProps,
    type GridItemOwnProps,
    type GridSpan,
} from "./Grid/Grid";
export { GridCard, type GridCardProps } from "./Grid/GridCard";
export { beerPropsToClassName, splitBeerProps, type sharedBeerCSSProps } from "./beerSharedProps";
export { Button, type ButtonProps } from "./Button/Button";
export { SplitButton, type SplitButtonProps as SplitButtonProps } from "./ButtonSplit/ButtonSplit";
export { Card, type CardProps } from "./card/card"
export { Icon, type IconProps } from "./Icon/Icon"
export { IconCard, type IconCardProps } from "./IconCard/IconCard"
export { Progress, type ProgressProps } from "./Progress/Progress"
export { List, type ListProps } from "./List/List"
export { Media, type MediaProps, type MediaOwnProps, type MediaElement } from "./Media/Media"
export { Table, type TableProps } from "./Table/Table"
export { StyledIcon, type StyledIconProps } from "./StyledIcon/StyledIcon"
export {
    Text,
    type TextProps,
    type TextOwnProps,
    type TextVariant,
    type TextSize,
    type TextLineHeight,
} from "./Text/Text"

// Navs
export { NavTabs, type NavTabsProps } from "./Navs/NavTabs/NavTabs"
export { NavBar, type NavBarProps } from "./Navs/NavBar/NavBar"
export { NavRail, NavRail as Nav, type NavRailProps, type NavProps, type navItem } from "./Navs/NavRail/NavRail"
export { Flex, type FlexProps } from "./Navs/Flex/Flex"
export { Steppers, type SteppersProps } from "./Navs/steppers/Steppers"
export { Tabs, type TabsProps, } from "./Navs/tabs/Tabs"

// types
export type { size, pos, space, align, padding } from "./types"

// classnames
export { classNames } from "./classNames"

// html elements
export type CodeProps = Omit<React.ComponentPropsWithoutRef<"code">, keyof sharedBeerCSSProps> &
    sharedBeerCSSProps;
export const Code = (props: CodeProps) => {
    const { beerClassName, restProps } = splitBeerProps(props);
    return React.createElement("code", { className: beerClassName, ...restProps });
};

export type BlockquoteProps = Omit<React.ComponentPropsWithoutRef<"blockquote">, keyof sharedBeerCSSProps> &
    sharedBeerCSSProps;
export const Blockquote = (props: BlockquoteProps) => {
    const { beerClassName, restProps } = splitBeerProps(props);
    return React.createElement("blockquote", { className: beerClassName, ...restProps });
};

export type DividerProps = Omit<React.ComponentPropsWithoutRef<"hr">, keyof sharedBeerCSSProps> &
    sharedBeerCSSProps & {
        size?: "small" | "medium" | "large";
        vertical?: boolean;
    };
export const Divider = ({ size, vertical, beerSize, flexDirection, ...props }: DividerProps) => {
    const { beerClassName, restProps } = splitBeerProps({
        ...props,
        beerSize: beerSize ?? size,
        flexDirection: flexDirection ?? (vertical ? "vertical" : undefined),
    });
    return React.createElement("hr", { className: beerClassName, ...restProps });
};
