import React from "react";
import styled from "styled-components";
import { TableProps } from "./Table.types";

const StyledTable = styled.table<{ disabled?: boolean }>`
    width: 100%;
    border-collapse: collapse;
    font-family: Arial, sans-serif;
    opacity: ${(props) => (props.disabled ? 0.5 : 1)};
    pointer-events: ${(props) => (props.disabled ? "none" : "auto")};
    background-color: ${(props) => (props.disabled ? "#f5f5f5" : "transparent")};

    @media (max-width: 768px) {
        display: block;
        overflow-x: auto;
        white-space: nowrap;
    }
`;

const Table: React.FC<TableProps> = ({ children, disabled = false }) => {
    return <StyledTable disabled={disabled}>{children}</StyledTable>;
};

export default Table;