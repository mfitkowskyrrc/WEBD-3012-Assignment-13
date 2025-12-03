import React from "react";
import { render, screen } from "@testing-library/react";
import "jest-styled-components";
import Dropdown from "./Dropdown";

describe("Dropdown Component", () => {
  test("is visible", () => {
    render(<Dropdown options={["A", "B"]} />);
    expect(screen.getByRole("combobox")).toBeVisible();
  });

  test("changes background when disabled", () => {
    render(<Dropdown options={["A"]} disabled />);
    const select = screen.getByRole("combobox");

    expect(select).toHaveStyleRule("background-color", "#f0f0f0");
    expect(select).toHaveStyleRule("cursor", "not-allowed");
  });
});