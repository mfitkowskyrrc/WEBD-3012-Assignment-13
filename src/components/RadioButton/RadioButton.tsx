import React from "react";
import styled from "styled-components";
import { RadioButtonProps } from "./RadioButton.types";

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px; 
  margin-bottom: 8px;
`;

const StyledInput = styled.input<{ disabled?: boolean }>`
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  accent-color: ${(props) => (props.disabled ? "#999" : "#007bff")};
`;

const Label = styled.label<{ disabled?: boolean }>`
  font-size: 16px;
  font-family: sans-serif;
  color: ${(props) => (props.disabled ? "#999" : "#000")};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
`;

const RadioButton: React.FC<RadioButtonProps> = ({ 
  label, name, value, checked, disabled = false, onChange 
}) => {
  return (
    <Wrapper>
      <StyledInput 
        type="radio" 
        id={value} 
        name={name} 
        value={value} 
        checked={checked} 
        disabled={disabled}
        onChange={onChange} 
      />
      <Label htmlFor={value} disabled={disabled}>
        {label}
      </Label>
    </Wrapper>
  );
};

export default RadioButton;