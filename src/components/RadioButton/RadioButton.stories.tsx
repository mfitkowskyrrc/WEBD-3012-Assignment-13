import React from "react";
// @ts-ignore
import type { Meta, StoryObj } from "@storybook/react";
import RadioButton from "./RadioButton";
import { RadioButtonProps } from "./RadioButton.types"

const meta: Meta<typeof RadioButton> = {
  component: RadioButton,
  title: "Marbella/RadioButton",
  argTypes: {
    disabled: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof RadioButton>;

export const Default: Story = {
  args: {
    name: "transport", 
    disabled: false,
    label: "", 
    value: "", 
  },
  render: (args : RadioButtonProps) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <p style={{ fontFamily: 'sans-serif', margin: '0 0 10px' }}>
        How do you get to work?
      </p>

      <RadioButton 
        {...args} 
        label="Drive my car" 
        value="car" 
      />

      <RadioButton 
        {...args} 
        label="Take the bus" 
        value="bus" 
      />

       <RadioButton 
        {...args} 
        label="Walk" 
        value="walk" 
      />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    name: "transport-disabled",
    disabled: true,
    label: "",
    value: "",
  },
  render: (args : RadioButtonProps) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <RadioButton {...args} label="Standard Shipping (Unavailable)" value="standard" />
      <RadioButton {...args} label="Express Shipping (Unavailable)" value="express" checked />
    </div>
  ),
};