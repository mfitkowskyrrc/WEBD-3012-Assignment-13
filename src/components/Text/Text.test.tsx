import React from "react";
import {render, screen} from "@testing-library/react";
import "jest-styled-components";
import Text from "./Text";

describe("Text Component", () => {
    test("is visible", () => {
        render(<Text content="Sample Text" />);
        const textElement = screen.getByText("Sample Text");
        expect(screen.getByText("Sample Text")).toBeVisible();
    });

    test("changes style when disabled", () => {
        render(<Text content="Disabled Text" disabled />);
        const textElement = screen.getByText("Disabled Text");

        expect(textElement).toHaveStyleRule("color", "#b0b0b0");
        expect(textElement).toHaveStyleRule("cursor", "not-allowed");
    });
});