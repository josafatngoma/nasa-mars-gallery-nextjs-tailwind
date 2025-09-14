"use client";

import React from "react";
import { MarsPhotoItem } from "@/lib/types";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import FilterCamera from "@/components/shared/FilterCamera";
import FilterRover from "@/components/shared/FilterRover";
import FilterDate from "@/components/shared/FilterDate";
import SearchInput from "@/components/shared/SearchInput";
import { PaginationPhotos } from "@/components/shared/PaginationPhotos";

export default function GaleriaComponent() {

    const router = useRouter();
    const searchParams = useSearchParams();

    /*primeiros valores da url*/
    const initialCamera = searchParams?.get("camera") ?? "";
    const initialRover = searchParams?.get("rover") ?? "curiosity";
    const initialDate = searchParams?.get("date") ?? "2015-03-06";
    
    const [camera, setCamera] = React.useState<string>(initialCamera);
    const [rover, setRover] = React.useState<string>(initialRover);
    const [date, setDate] = React.useState<string>(initialDate);
    const [mars_photos, setMarsPhotos] = React.useState<MarsPhotoItem[]>([]);
    const [dates, setDates] = React.useState<string[]>([]);
    const [load, setLoad] = React.useState<boolean>(false);
    const [page, setPage] = React.useState<number>(1);

    /* chave da API no .env.local */
    const apiKey = process.env.NEXT_PUBLIC_NASA_API_KEY || "DEMO_KEY";

    /* buscando as fotos na API */
    const fetchApi = async (
        selectedCamera: string, 
        selectedRover: string, 
        selectedDate: string, 
        selectedPage: number
    ) => {
        setLoad(true);

        try {
            const roverName = selectedRover || "curiosity";
            const earthDate = selectedDate || "2015-03-06";
            
            /* consultando a API e definidno os parametros*/
            const url = new URL(`https://api.nasa.gov/mars-photos/api/v1/rovers/${roverName}/photos`);
            url.searchParams.set("earth_date", earthDate);
            url.searchParams.set("page", String(selectedPage));
            if (selectedCamera && selectedCamera !== "todas") {
                url.searchParams.set("camera", selectedCamera);
            }
            url.searchParams.set("api_key", apiKey);

            // console.log("API Request:", url.toString(), "Camera:", selectedCamera, "Rover:", selectedRover, "Date:", selectedDate);

            const res = await fetch(url.toString());
            const json = await res.json();
            const photos: MarsPhotoItem[] = Array.isArray(json.photos) 
                ? json.photos : [];
                setMarsPhotos(photos);

            // Atualiza datas únicas para FilterDate
            const uniqueDates = Array.from(new Set(photos.map(p => p.earth_date))).sort();
            setDates(uniqueDates);

        } catch (err) {
            console.error("Erro ao acessar API", err);
            setMarsPhotos([]);
        } finally {
            setLoad(false);
        }
    };

    /* buscando todas as todas (pelo rover) */
    const fetchManifest = async (roverName: string) => {
        try {
            if (!roverName) return;

            const manifestRes = await fetch(`https://api.nasa.gov/mars-photos/api/v1/manifests/${roverName}?api_key=${apiKey}`);
            const manifestJson = await manifestRes.json();
            
            const allDates: string[] = manifestJson?.photo_manifest?.photos?.map((p: { earth_date: string }) => p.earth_date) || [];
            setDates(allDates);

            // Define a data inicial se ainda não houver
            if (!date && allDates.length > 0) setDate(allDates[allDates.length - 1]);
        } catch (err) {
            console.error("Erro ao buscar manifesto do rover", err);
            setDates([]);
        }
    };

    // Atualiza URL sem recarregar a página
    const updateUrl = (newCamera?: string, newRover?: string, newDate?: string) => {
        const params = new URLSearchParams(window.location.search);

        const cam = newCamera !== undefined ? newCamera : camera;
        const rov = newRover !== undefined ? newRover : rover;
        const dat = newDate !== undefined ? newDate : date;

        if (!cam || cam === "todas") params.delete("camera");
        else params.set("camera", cam);

        if (!rov || rov === "curiosity") params.delete("rover");
        else params.set("rover", rov);

        if (!dat || dat === "2015-03-06") params.delete("date");
        else params.set("date", dat);

        const path = window.location.pathname || "/";
        router.push(params.toString() ? `${path}?${params.toString()}` : path, { scroll: false });
    };

    // Handlers dos filtros
    const handleCameraChange = (value: string) => {
        setCamera(value);
        updateUrl(value, undefined, undefined);
        setPage(1); // volta para página 1
        fetchApi(value, rover, date, 1);
    };

    const handleRoverChange = (value: string) => {
        setRover(value);
        updateUrl(undefined, value, undefined);
        fetchManifest(value);
        setPage(1);
        fetchApi(camera, value, date, 1);
    };

    const handleDateChange = (value: string) => {
        setDate(value);
        updateUrl(undefined, undefined, value);
        setPage(1);
        fetchApi(camera, rover, value, 1);
    };

    const handleSearchChange = (value: string) => {
        setCamera(value);
        updateUrl(value, undefined, undefined);
        setPage(1);
        fetchApi(value, rover, date, 1);
    };

    /* estado inicial */
    React.useEffect(() => {
        fetchManifest(rover);
        fetchApi(camera, rover, date, page);
    }, []);
        
    return(
        <section className="bg-[#f0f0f0] relative flex justify-center py-12 bg-cover bg-center bg-no-repeat">
            <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-black/40 to-transparent pointer-events-none"></div>
            
            <div className="relative z-10 max-w-6xl px-4 w-full">
            
            {/* Busca e Filtros */}
            <SearchInput camera={camera} rover={rover} date={date} onSearch={handleSearchChange} />
            <FilterCamera selected={camera} onValueChange={handleCameraChange} />
            <FilterRover selected={rover} onValueChange={handleRoverChange} />
            <FilterDate selected={date} dates={dates} onValueChange={handleDateChange} />
                
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 max-w-6xl px-4 py-6">
                    {mars_photos.length > 0 ? ( 
                        mars_photos.map((photo_item) => (
                            <div key={photo_item.id} className="relative w-full h-64 mb-4 break-inside-avoid">
                                <Image
                                    src={photo_item.img_src}
                                    alt={``}
                                    fill
                                    className="w-full h-auto rounded-xl shadow-md object-cover hover:scale-[1.03] hover:shadow-lg transition-transform duration-300 cursor-pointer"
                                    unoptimized
                                />

                                <p className="absolute bottom-2 left-2 text-xs font-extralight text-white bg-black/60 px-2 py-1 rounded">
                                    Câmera: {photo_item.camera.full_name} <br />
                                    Rover: {photo_item.rover.name} <br />
                                    Data (na Terra): {photo_item.earth_date.toString()} <br />
                                </p>
                            </div>
                        ))
                    ) : (
                        <h1>NENHUMA FOTO ENCONTRADA</h1>
                    )}

                </div>
                    <PaginationPhotos
                        page={page}
                        onPageChange={(newPage) => {
                            setPage(newPage);
                            fetchApi(camera, rover, date, newPage);
                        }}
                        hasNextPage={mars_photos.length > 0}
                    />
            </div>

        </section>
    )
}