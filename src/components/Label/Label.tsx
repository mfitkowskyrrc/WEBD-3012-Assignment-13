import React from "react";
import styled from "styled-components";
import { LabelProps } from "./Label.types";

const StyledLabel = styled.label<{ disabled?: boolean }>`
  font-family: sans-serif;
  font-weight: bold;
  font-size: 14px;
  
  color: ${(props) => (props.disabled ? "#9e9e9e" : "#333333")};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "default")};

  @media (max-width: 768px) {
    font-size: 16px; 
  }
`;

const Label: React.FC<LabelProps> = ({ text, htmlFor, disabled = false }) => {
  return (
    <StyledLabel htmlFor={htmlFor} disabled={disabled}>
      {text}
    </StyledLabel>
  );
};

export default Label;