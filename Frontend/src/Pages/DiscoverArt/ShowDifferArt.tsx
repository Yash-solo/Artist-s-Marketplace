import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { nanoid } from "nanoid";
import ArtCard from "../../Componants/ArtCard";

interface artdata {
    title: string,
    description: string,
    imageUrl: string,
    proofUrl: string,
    category: string,
    size: string,
    listingType: string,
    Currency: string,
    price: number,
    isSold: boolean,

}

interface propsData {
    artname: string,
}
const ShowDifferArt = (props: propsData) => {
    const [searchParams] = useSearchParams();
    const [artworks, setArtworks] = useState<artdata[]>([]);



    useEffect(() => {
        async function FindArtByName() {
            //set params
            searchParams.set("ArtName", props.artname);

            const response = await fetch(`http://localhost:3000/ArtDataByName?${searchParams.toString()}`);

            if (response.ok) {
                const data = await response.json();
                setArtworks(data.artworks);//set artworks that bring from the database. 
            }
        }
        FindArtByName();
    }, [props.artname, searchParams])


    const RenderArt = artworks.map((art) => {
        return <ArtCard key={nanoid()} art={art} />
    })

    return (
        <>
            <div className="w-full h-full  z-1000  bg-white  px-1 md:px-25">

                <div className="w-full  h-auto columns-2 sm:columns-2 md:columns-3 lg:columns-5 gap-2">
                    {RenderArt}
                </div>
            </div>


        </>
    )
}

export default ShowDifferArt
