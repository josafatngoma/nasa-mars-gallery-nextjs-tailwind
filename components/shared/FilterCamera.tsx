"use client"

import { useSearchParams } from "next/navigation"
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
const cameras = [
    "FHAZ", // Front Hazard Avoidance Camera
    "RHAZ", // Rear Hazard Avoidance Camera
    "MAST", // Mast Camera
    "CHEMCAM", // Chemistry and Camera Complex
    "MAHLI", // Mars Hand Lens Imager
    "MARDI", // Mars Descent Imager
    "NAVCAM", // Navigation Camera
    "PANCAM", // Panoramic Camera
    "MINITES", // Miniature Thermal Emission Spectrometer
];

interface FilterCameraProps {
    selected: string;
    onValueChange: (camera: string) => void;
}

export default function FilterCamera({ selected, onValueChange}: FilterCameraProps) {
    const params = useSearchParams();
    const [position, setPosition] = React.useState<string>(selected || "todas");

    React.useEffect(() =>{
        setPosition(selected || "todas");
    }, [selected]);

    function handleChangeFilter(value: string) {
        setPosition(value);
        onValueChange(value);
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline">Câmera</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>Filtrar por:</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value={position} onValueChange={handleChangeFilter}>
                    <DropdownMenuRadioItem value="todas">
                        TODAS
                    </DropdownMenuRadioItem>
                    {cameras.length > 0 ? (
                        cameras.map((cam) => (
                            <DropdownMenuRadioItem key={cam} value={cam}>
                                {cam}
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
