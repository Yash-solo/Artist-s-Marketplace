import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ArtDiv from "./ArtDiv";
import { nanoid } from "nanoid";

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
                console.log(data);
                setArtworks(data.artworks);//set artworks that bring from the database. 
            }
        }
        FindArtByName();
    }, [props.artname, searchParams])


    const RenderArt = artworks.map((art) => {
        return <ArtDiv key={nanoid()} artworks={art} />
    })

    return (
        <>
            <div className="w-full h-full fixed z-1000 top-0 left-0 bg-white py-15 px-1 md:px-25">
                <button onClick={handleClick} className="bg-white ">
                    <img className="h-5 cursor-pointer w-5 absolute top-5 left-5 md:top-5 md:left-10" src="/src/assets/back.png" alt="Go back" />
                </button>
                {/* show artworks right now */}
                <div className="w-full grid grid-cols-3 gap-0">
                    {RenderArt}

                </div>
            </div>


        </>
    )
}

export default ShowDifferArt
