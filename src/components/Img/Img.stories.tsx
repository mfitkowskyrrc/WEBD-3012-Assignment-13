import React from "react";
// @ts-ignore
import type { Meta, StoryObj } from "@storybook/react";
import Img from "./Img";
import { ImgProps } from "./Img.types";

const meta: Meta<typeof Img> = {
  component: Img,
  title: "Marbella/Img",
  argTypes: {
    disabled: { control: "boolean" },
    width: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof Img>;

export const Default: Story = {
  args: {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvzTAz0n_p5GyzLkmRP0JZ-r_Cd0dEfUmbjw&s", 
    alt: "A generic placeholder image",
    disabled: false,
    width: "300px",
  },
};

export const Disabled: Story = {
  args: {
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvzTAz0n_p5GyzLkmRP0JZ-r_Cd0dEfUmbjw&s",
    alt: "Disabled image",
    disabled: true,
    width: "300px",
  },
};