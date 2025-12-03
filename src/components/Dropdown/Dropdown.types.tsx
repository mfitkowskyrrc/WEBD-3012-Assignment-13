import { ChangeEventHandler } from "react";

export interface DropdownProps {
    options: string[];
    onChange?: ChangeEventHandler<HTMLSelectElement>;
    disabled?: boolean;
}