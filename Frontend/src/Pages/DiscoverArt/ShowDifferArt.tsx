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
    setShowArt: (val: boolean) => void,
    artname: string,
}
const ShowDifferArt = (props: propsData) => {
    const [searchParams] = useSearchParams();
    const [artworks, setArtworks] = useState<artdata[]>([]);


    const handleClick = () => {
        props.setShowArt(false);
    }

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
            <div className="w-full overflow-y-auto [&::-webkit-scrollbar]:hidden h-full fixed z-1000 top-0 left-0 bg-white  px-1 md:px-25">
                <button onClick={handleClick} className="bg-white p-3 flex items-center gap-2">
                    <img className="h-5 w-5 cursor-pointer" src="/src/assets/back.png" alt="Go back" />
                    <h1 className="text-xl">Available Result</h1>
                </button>
                {/* show artworks right now */}

                <div className="w-full  h-auto columns-2 sm:columns-2 md:columns-3 lg:columns-5 gap-2">
                    {RenderArt}
                </div>
            </div>


        </>
    )
}

export default ShowDifferArt
