import React, { ReactNode } from "react";
import styled from "styled-components";

export interface TableHeaderProps {
  children: ReactNode;
  disabled?: boolean;
}

const StyledHeader = styled.thead<{ disabled?: boolean }>`
  /* Darker background if disabled */
  background-color: ${(props) => (props.disabled ? "#cccccc" : "transparent")};
`;

const TableHeader: React.FC<TableHeaderProps> = ({ children, disabled = false }) => {
  return <StyledHeader disabled={disabled}>{children}</StyledHeader>;
};

export default TableHeader;