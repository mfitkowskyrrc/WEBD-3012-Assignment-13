import React from "react";
import { render, screen } from "@testing-library/react";
import "jest-styled-components";
import Card from "./Card";

describe("Card Component", () => {
  test("is visible", () => {
    render(<Card title="Test Card" content="Content" />);
    expect(screen.getByText("Test Card")).toBeVisible();
  });

  test("changes style when disabled", () => {
    render(<Card title="Test Card" content="Content" disabled />);
    const card = screen.getByTestId("card");
    
    // Check background change
    expect(card).toHaveStyleRule("background-color", "#f0f0f0");
    // Check cursor change
    expect(card).toHaveStyleRule("cursor", "not-allowed");
  });
});