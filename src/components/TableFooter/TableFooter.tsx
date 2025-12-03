import React, { ReactNode } from "react";
import styled from "styled-components";

export interface TableFooterProps {
  children: ReactNode;
  disabled?: boolean;
}

const StyledFooter = styled.tfoot<{ disabled?: boolean }>`
  font-weight: bold;
  background-color: ${(props) => (props.disabled ? "#cccccc" : "#f1f1f1")};
`;

const TableFooter: React.FC<TableFooterProps> = ({ children, disabled = false }) => {
  return <StyledFooter disabled={disabled}>{children}</StyledFooter>;
};

export default TableFooter;