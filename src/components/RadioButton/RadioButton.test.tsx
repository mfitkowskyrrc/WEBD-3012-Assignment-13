import React from "react";
import { render, screen } from "@testing-library/react";
import "jest-styled-components";
import RadioButton from "./RadioButton";

describe("RadioButton Component", () => {
  test("renders a group of radio buttons", () => {
    render(
      <div>
        <RadioButton label="Option A" name="test-group" value="a" />
        <RadioButton label="Option B" name="test-group" value="b" />
      </div>
    );

    expect(screen.getByLabelText("Option A")).toBeVisible();
    expect(screen.getByLabelText("Option B")).toBeVisible();
  });

  test("changes label color when disabled", () => {
    render(<RadioButton label="Disabled Radio" name="test" value="1" disabled />);
    const label = screen.getByText("Disabled Radio");
    expect(label).toHaveStyleRule("color", "#999");
  });
});