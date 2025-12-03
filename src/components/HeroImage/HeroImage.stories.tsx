import React from "react";
// @ts-ignore
import type { Meta, StoryObj } from "@storybook/react";
import HeroImage from "./HeroImage";
import { HeroImageProps } from "./HeroImage.types";

const meta: Meta<typeof HeroImage> = {
  component: HeroImage,
  title: "Marbella/HeroImage",
  argTypes: {
    disabled: { control: "boolean" },
    text: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof HeroImage>;

export const Default: Story = {
  args: {
    src: "https://static0.srcdn.com/wordpress/wp-content/uploads/2022/03/ewan-mcgregor-as-obi-wan-kenobi-with-darth-vader-in-the-background.jpg?w=1200&h=675&fit=crop", 
    text: "Hello There",
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    src: "https://picsum.photos/id/10/800/300",
    text: "Offline",
    disabled: true,
  },
  render: (args: HeroImageProps) => <HeroImage {...args} />,
};