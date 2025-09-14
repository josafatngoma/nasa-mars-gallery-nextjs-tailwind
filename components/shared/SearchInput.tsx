"use client";

import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

interface SearchInputProps {
    camera: string;
    rover: string;
    date: string;
    onSearch: (searchText: string) => void;
}

export default function SearchInput({ camera, rover, date, onSearch }: SearchInputProps) {
    const router = useRouter();
    const [searchText, setSearchText] = React.useState<string>(camera || "");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchText(value);

        /* alterando a URL */
        const params = new URLSearchParams(window.location.search);
        if (value) params.set("camera", value);
        else params.delete("camera");

        if (rover && rover !== "curiosity") params.set("rover", rover);
        else params.delete("rover");

        if (date && date !== "2015-03-06") params.set("date", date);
        else params.delete("date");

        router.push(params.toString() ? `?${params.toString()}` : window.location.pathname, { scroll: false });

        /* alterarando as gotos ao pesquisar */
        onSearch(value);
    };

    return(
        <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
                type="search" 
                placeholder="Buscar..."
                value={searchText}
                className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px]" 
                onChange={handleChange}
            />
        </div>
    )
}