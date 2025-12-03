import React from "react";
import { render, screen } from "@testing-library/react";
import "jest-styled-components";
import Img from "./Img";

describe("Img Component", () => {
  test("is visible", () => {
    render(<Img src="test.jpg" alt="Test Image" />);
    expect(screen.getByRole("img")).toBeVisible();
  });

  test("changes style when disabled", () => {
    render(<Img src="test.jpg" alt="Test Image" disabled />);
    const img = screen.getByRole("img");

    expect(img).toHaveStyleRule("filter", "grayscale(100%)");
    expect(img).toHaveStyleRule("opacity", "0.5");
  });
});