import { ReactNode } from "react";
export interface TableCellProps {
    children: ReactNode;
    disabled?: boolean;
    isHeader?: boolean;
    align?: "left" | "center" | "right";
}