import React from "react";
import styled from "styled-components";
import { TextProps } from "./Text.types";

const StyledText = styled.p<{ disabled?: boolean; size?: "small" | "medium" | "large" }>`
    font-family: Arial, sans-serif;
    margin: 0;

    font-size: ${(props) =>
        props.size === "small"
            ? "12px"
            : props.size === "medium"
            ? "16px"
            : "20px"};
    color: ${(props) => (props.disabled ? "#b0b0b0" : "#000000")};
    cursor: ${(props) => (props.disabled ? "not-allowed" : "default")};

    @media (max-width: 768px) {
        font-size: 14px;
    }
`;

const Text: React.FC<TextProps> = ({ content, disabled = false, size = "medium" }) => {
    return (
        <StyledText disabled={disabled} size={size}>
            {content}
        </StyledText>
    );
};

export default Text;