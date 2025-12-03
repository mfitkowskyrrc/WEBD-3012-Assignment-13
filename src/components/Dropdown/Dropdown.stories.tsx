import React from "react";
// @ts-ignore
import type { Meta, StoryObj } from "@storybook/react";
import Dropdown from "./Dropdown";

const meta: Meta<typeof Dropdown> = {
  component: Dropdown,
  title: "Marbella/Dropdown",
  argTypes: {
    disabled: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof Dropdown>;

export const Default: Story = {
  args: {
    options: ["Select an option...", "Option 1", "Option 2", "Option 3"],
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    options: ["Cannot select me", "Option 2"],
    disabled: true,
  },
};