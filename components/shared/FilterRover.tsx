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

/* câmeras principais e oficiais dos roverrs */
const rovers = [
    "curiosity",
    "opportunity",
    "spirit",
];

interface FilterRoverProps {
    selected: string;
    onValueChange: (rover: string) => void;
}

export default function FilterRover({ selected, onValueChange}: FilterRoverProps) {
    const [position, setPosition] = React.useState<string>(selected || "curiosity");

    React.useEffect(() =>{
        setPosition(selected || "curiosity");
    }, [selected]);

    function handleChangeFilter(value: string) {
        setPosition(value);
        onValueChange(value);
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">Rover</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>Filtrar por:</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value={position} onValueChange={handleChangeFilter}>
                    {rovers.length > 0 ? (
                        rovers.map((rov) => (
                            <DropdownMenuRadioItem key={rov} value={rov}>
                                {rov}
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
