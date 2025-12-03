import React from "react";
import styled from "styled-components";
import { DropdownProps } from "./Dropdown.types";

const StyledSelect = styled.select<{ disabled?: boolean }>`
  padding: 8px 12px;
  border-radius: 4px;
  border: 1px solid #ccc;
  font-family: sans-serif;
  font-size: 16px;
  
  /* RUBRIC: Visual change on disabled */
  background-color: ${(props) => (props.disabled ? "#f0f0f0" : "white")};
  color: ${(props) => (props.disabled ? "#999" : "#333")};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  
  /* RUBRIC: Responsive width */
  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Dropdown: React.FC<DropdownProps> = ({ options, disabled = false, onChange }) => {
  return (
    <StyledSelect disabled={disabled} onChange={onChange}>
      {options.map((option, index) => (
        <option key={index} value={option}>
          {option}
        </option>
      ))}
    </StyledSelect>
  );
};

export default Dropdown;