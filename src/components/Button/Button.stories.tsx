import React from "react";
// @ts-ignore
import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Button";

const meta: Meta<typeof Button> = {
  component: Button,
  title: "Marbella/Button",
  argTypes: {
    disabled: { control: "boolean" },
    primary: { control: "boolean" },
    text: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    primary: true,
    disabled: false,
    text: "Primary",
  },
};

export const Secondary: Story = {
  args: {
    primary: false,
    disabled: false,
    text: "Secondary",
  },
};

export const Disabled: Story = {
  args: {
    primary: false,
    disabled: true,
    text: "Disabled",
  },
};