"use client"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import React from "react";

interface FilterDateProps {
    selected: string;
    dates: string[]; /* datas dinâmicas e existentes na API */
    onValueChange: (rover: string) => void;
}

export default function FilterDate({ selected, dates, onValueChange}: FilterDateProps) {
    const [position, setPosition] = React.useState<string>(selected || "2015-03-06");

    React.useEffect(() =>{
        setPosition(selected || "2015-03-06");
    }, [selected]);

    function handleChangeFilter(value: string) {
        setPosition(value);
        onValueChange(value);
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">Data (Terrestre)</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>Filtrar aos:</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value={position} onValueChange={handleChangeFilter}>
                    {dates.length > 0 ? (
                        dates.map((date) => (
                            <DropdownMenuRadioItem key={date} value={date}>
                                {date}
                            </DropdownMenuRadioItem>
                        ))
                    ) : (
                        <DropdownMenuRadioItem value="buscando..." disabled>
                            Buscando...
                        </DropdownMenuRadioItem>
                    )}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
