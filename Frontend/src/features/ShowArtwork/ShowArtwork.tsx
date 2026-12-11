import { useState } from "react";
import ArtShowcase from "./ArtShowcase";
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
interface ARTprops {
    art: artdata,
}
const ShowArtwork = (props: ARTprops) => {

    const [showproof, setShowProof] = useState<boolean>(false);
    const [showArt, setShowArt] = useState<boolean>(false);

    const handleShowArt = () => {
        setShowArt(!showArt);
    }
    return (
        <>
            {showArt ? <ArtShowcase setShowArt={setShowArt} setShowProof={setShowProof} showproof={showproof} art={props.art} /> : ""}
            <div

                className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm"
            >
                <div className="relative h-64 bg-stone-200">
                    <img
                        src={showproof ? props.art.proofUrl : props.art.imageUrl}
                        alt={props.art.title}
                        className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-black/70 text-white text-xs px-2 py-0.5 rounded">
                        {props.art.size} • {props.art.category}
                    </span>
                    <button
                        onClick={() => setShowProof(!showproof)}
                        className="absolute cursor-pointer bottom-2.5 right-2.5 bg-white/95 text-stone-900 text-xs font-semibold px-2.5 py-1 rounded-full shadow"
                    >
                        {showproof ? "🎨 Final Art" : "✏️ Real Proof"}
                    </button>
                </div>
                <div onClick={handleShowArt} className="p-4 flex cursor-pointer justify-between items-center">
                    <div>
                        <h3 className="font-semibold text-sm text-stone-900">{props.art.title}</h3>
                        <span className="text-xs text-stone-500">
                            {props.art.listingType === "ready_to_ship" ? "Original Available" : "Portfolio Sample"}
                        </span>
                    </div>
                    <span className="font-bold text-amber-700">₹{props.art.price}</span>
                </div>
            </div>
        </>
    )
}

export default ShowArtwork
