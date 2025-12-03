import React, { ReactNode } from "react";
import styled from "styled-components";

export interface TableRowProps {
  children: ReactNode;
  disabled?: boolean;
}

const StyledRow = styled.tr<{ disabled?: boolean }>`
  &:hover {
    background-color: ${(props) => (props.disabled ? "transparent" : "#f9f9f9")};
  }
`;

const TableRow: React.FC<TableRowProps> = ({ children, disabled = false }) => {
  return <StyledRow disabled={disabled}>{children}</StyledRow>;
};

export default TableRow;