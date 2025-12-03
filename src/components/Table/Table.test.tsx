import React from "react";
import { render, screen } from "@testing-library/react";
import "jest-styled-components";
import Table from "./Table";
import TableRow from "../TableRow/TableRow";
import TableCell from "../TableCell/TableCell";

describe("Table Component", () => {
  test("renders the table and is visible", () => {
    render(
      <Table>
        <tbody>
          <TableRow>
            <TableCell>Test Data</TableCell>
          </TableRow>
        </tbody>
      </Table>
    );
    expect(screen.getByRole("table")).toBeVisible();
  });

  test("changes style when disabled", () => {
    render(
      <Table disabled>
        <tbody>
          <TableRow>
            <TableCell>Disabled Data</TableCell>
          </TableRow>
        </tbody>
      </Table>
    );
    
    const tableElement = screen.getByRole("table");

    expect(tableElement).toHaveStyleRule("opacity", "0.5");
    expect(tableElement).toHaveStyleRule("pointer-events", "none");
    expect(tableElement).toHaveStyleRule("background-color", "#f5f5f5");
  });
});