import React from "react";
// @ts-ignore
import type { Meta, StoryObj } from "@storybook/react";
import Label from "./Label";

const meta: Meta<typeof Label> = {
  component: Label,
  title: "Marbella/Label",
  argTypes: {
    disabled: { control: "boolean" },
    text: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof Label>;

export const Default: Story = {
  args: {
    text: "Username:",
    disabled: false,
    htmlFor: "username-input",
  },
};

export const Disabled: Story = {
  args: {
    text: "Username (Disabled):",
    disabled: true,
  },
};