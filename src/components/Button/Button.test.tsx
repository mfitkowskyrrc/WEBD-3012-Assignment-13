import React from "react";
import { render, screen } from "@testing-library/react";
import "jest-styled-components";
import Button from "./Button";

describe("Button Component", () => {
  
  // Test 1: Visibility
  test("renders the button and is visible", () => {
    render(<Button text="Click Me" />);
    const buttonElement = screen.getByRole("button", { name: /Click Me/i });
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toBeVisible();
  });

  // Test 2: Background color changes when disabled
  test("changes style when disabled", () => {
    render(<Button text="Disabled" disabled primary={false} />);
    const buttonElement = screen.getByRole("button", { name: /Disabled/i });
    
    // Check against the logic in styled component
    // We set opacity to 0.5 and cursor to not-allowed
    expect(buttonElement).toHaveStyleRule("opacity", "0.5");
    expect(buttonElement).toHaveStyleRule("cursor", "not-allowed");
  });
});