import React from "react";
// @ts-ignore
import type { Meta, StoryObj } from "@storybook/react";
import Card from "./Card";
import { CardProps } from "./Card.types";

const meta: Meta<typeof Card> = {
  component: Card,
  title: "Marbella/Card",
  argTypes: {
    disabled: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: "Beautiful Sunset",
    content: "The sun set over the horizon, painting the sky in shades of pink and orange.",
    image: "https://picsum.photos/id/101/300/180",
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    title: "Item Unavailable",
    content: "This item is currently out of stock.",
    image: "https://picsum.photos/id/101/300/180",
    disabled: true,
  },
  render: (args: CardProps) => <Card {...args} />,
};