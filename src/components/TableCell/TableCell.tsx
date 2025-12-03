import React from "react";
import styled from "styled-components";
import { TableCellProps } from "./TableCell.types";

const StyledCell = styled.td<{ align?: "left" | "center" | "right"; disabled?: boolean }>`
    padding: 10px;
    text-align: ${(props) => props.align || "left"};

    olor: ${(props) => (props.disabled ? "#999999" : "#000000")};
`;

const StyledHeaderCell = styled(StyledCell).attrs({ as: "th" })`
    background-color: #f2f2f2;
    font-weight: bold;
`;

const TableCell: React.FC<TableCellProps> = ({
    children,
    isHeader = false,
    align = "left",
    disabled = false
}) => {
    const Component = isHeader ? StyledHeaderCell : StyledCell;
    return (
        <Component align={align} disabled={disabled}>
            {children}
        </Component>
    );
}

export default TableCell;