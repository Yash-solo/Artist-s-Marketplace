import { useState } from "react";
import ArtShowcase from "../features/ShowArtwork/ArtShowcase";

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
    art: artdata
}
const ArtCard = (props: propsData) => {

    const [showproof, setShowProof] = useState<boolean>(false);
    const [isArtOpen, setArtOpen] = useState<boolean>(false);

    const handleArtClick = () => {
        setArtOpen(!isArtOpen);
    }

    return (
        <>
            <div onClick={handleArtClick} className="mb-3 break-inside-avoid cursor-pointer transform transition-all duration-150 ease-in-out hover:shadow-[0px_2px_5px_rgba(0,0,0,0.5)] hover:-translate-y-0.5 w-full bg-amber-300">
                <img className="object-cover h-full w-full" src={props.art.imageUrl} alt={props.art.title} />
            </div>
            {isArtOpen ? <ArtShowcase setShowProof={setShowProof} showproof={showproof} setShowArt={setArtOpen} art={props.art} /> : ""}
        </>
    )
}

export default ArtCard
