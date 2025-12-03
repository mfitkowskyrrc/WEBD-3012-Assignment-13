import React from "react";
// @ts-ignore
import type { Meta, StoryObj } from "@storybook/react";
import Table from "./Table";
import { TableProps } from "./Table.types";
import TableHeader from "../TableHeader/TableHeader";
import TableRow from "../TableRow/TableRow";
import TableCell from "../TableCell/TableCell";
import TableFooter from "../TableFooter/TableFooter";

const meta: Meta<typeof Table> = {
  component: Table,
  title: "Marbella/Table",
  argTypes: {
    disabled: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof Table>;


export const Default: Story = {
  args: {
    disabled: false,
  },
  render: (args: TableProps) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableCell isHeader>Name</TableCell>
          <TableCell isHeader>Status</TableCell>
        </TableRow>
      </TableHeader>
      <tbody>
        <TableRow>
          <TableCell>Mike</TableCell>
          <TableCell>Active</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Dillon</TableCell>
          <TableCell>Active</TableCell>
        </TableRow>
      </tbody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell>2 Users</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
};

// disabled example
export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args: TableProps) => (
    <Table {...args}>
      <TableHeader disabled>
        <TableRow>
          <TableCell isHeader>Name</TableCell>
          <TableCell isHeader>Role</TableCell>
        </TableRow>
      </TableHeader>
      <tbody>
        <TableRow disabled>
          <TableCell>Jane</TableCell>
          <TableCell>Admin</TableCell>
        </TableRow>
      </tbody>
    </Table>
  ),
};