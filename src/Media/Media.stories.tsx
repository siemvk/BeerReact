import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Media, type MediaProps } from "./Media";
import { sb_size } from "../storybookTypes";

const sampleImg =
    "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=600&auto=format&fit=crop";

const meta: Meta<MediaProps<"img">> = {
    title: "M3/Media",
    component: Media,
    tags: ["autodocs"],
    argTypes: {
        as: {
            control: "select",
            options: ["img", "video", "svg"],
            description: "Het onderliggende media-element",
        },
        size: sb_size,
        responsive: {
            control: "boolean",
            description: "Volledige breedte met vaste hoogte op basis van size",
        },
        emptyState: {
            control: "boolean",
            description: "BeerCSS .empty-state breedte (24rem)",
        },
        shape: {
            control: "select",
            options: [
                undefined,
                "circle",
                "square",
                "arch",
                "flower",
                "heart",
                "sided-cookie9",
                "sided-cookie12",
                "sunny",
                "diamond",
                "pill",
            ],
            description: "Alle BeerCSS shapes (circle/square direct, overige via Shape mask)",
        },
        rotate: {
            control: "select",
            options: [false, true, "slow", "fast"],
        },
        round: {
            control: "boolean",
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const AvatarCircle: Story = {
    args: {
        src: sampleImg,
        alt: "Avatar",
        shape: "circle",
        size: "large",
    },
};

export const RoundedSquare: Story = {
    args: {
        src: sampleImg,
        alt: "Thumbnail",
        round: true,
        size: "extra",
    },
};

export const ExpressiveShapes: Story = {
    render: () => (
        <div className="row wrap" style={{ gap: "16px" }}>
            <Media src={sampleImg} alt="Flower" shape="flower" size="large" />
            <Media src={sampleImg} alt="Arch" shape="arch" size="large" />
            <Media src={sampleImg} alt="Cookie" shape="sided-cookie9" size="large" />
            <Media src={sampleImg} alt="Heart" shape="heart" size="large" />
            <Media src={sampleImg} alt="Sunny" shape="sunny" size="large" rotate="slow" />
        </div>
    ),
};

export const ResponsiveBanner: Story = {
    args: {
        src: sampleImg,
        alt: "Banner",
        responsive: true,
        size: "medium",
        round: true,
    },
};

export const InlineSvg: Story = {
    render: () => (
        <Media as="svg" size="large" textColor="primary" viewBox="0 0 24 24">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </Media>
    ),
};
