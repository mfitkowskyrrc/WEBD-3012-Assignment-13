import React from "react";
import { render, screen } from "@testing-library/react";
import "jest-styled-components";
import HeroImage from "./HeroImage";

describe("HeroImage Component", () => {
  test("is visible", () => {
    render(<HeroImage src="test.jpg" text="Hero Text" />);
    expect(screen.getByText("Hero Text")).toBeVisible();
  });

  test("changes style when disabled", () => {
    render(<HeroImage src="test.jpg" text="Hero" disabled />);
    const container = screen.getByTestId("hero-container");
    
    expect(container).toHaveStyleRule("opacity", "0.5");
    expect(container).toHaveStyleRule("cursor", "not-allowed");
  });
});