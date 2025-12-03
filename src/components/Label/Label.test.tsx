import React from "react";
import { render, screen } from "@testing-library/react";
import "jest-styled-components"; 
import Label from "./Label";

describe("Label Component", () => {
  test("is visible", () => {
    render(<Label text="Test Label" />);
    expect(screen.getByText("Test Label")).toBeVisible();
  });

  test("changes color when disabled", () => {
    render(<Label text="Disabled Label" disabled />);
    const label = screen.getByText("Disabled Label");
    
    // Check if the color matches the hex code in our styled component
    expect(label).toHaveStyleRule("color", "#9e9e9e");
    expect(label).toHaveStyleRule("cursor", "not-allowed");
  });
});