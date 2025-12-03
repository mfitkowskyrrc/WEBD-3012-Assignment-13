import React from "react";
// @ts-ignore
import type { Meta, StoryObj } from "@storybook/react";
import Text from "./Text";

const meta: Meta<typeof Text> = {
    component: Text,
    title: "Marbella/Text",
    argTypes: {
        disabled: { control: "boolean" },
        content: { control: "text" },
        size: {
            control: "radio",
            options: ["small", "medium", "large"]
        },
    },
};
export default meta;

type Story = StoryObj<typeof Text>;

export const Small: Story = {
    args: {
        content: "This is small text.",
        disabled: false,
        size: "small",
    },
};

export const Medium: Story = {
    args: {
        content: "This is medium text.",
        disabled: false,
        size: "medium",
    },
};
export const Large: Story = {
    args: {
        content: "This is large text.",
        disabled: false,
        size: "large",
    },
};

export const Disabled: Story = {
    args: {
        content: "This text is disabled.",
        disabled: true,
        size: "medium",
    },
};  