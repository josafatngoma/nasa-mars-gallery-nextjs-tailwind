/* types para a NASA API */
export type MarsPhotoItem = {
    id: number;
    img_src: string;
    earth_date: string;
    camera: {
        id: number;
        full_name: string;
        rover_id: number;
    };
    rover: {
        id: number;
        name: string;
    }
}