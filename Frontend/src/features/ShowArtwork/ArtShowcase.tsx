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
    setShowProof: (val: boolean) => void,
    showproof: boolean,
    setShowArt: (val: boolean) => void,
    art: artdata,
}
const ArtShowcase = (props: ARTprops) => {
    const handleClick = () => {
        props.setShowArt(false);
    }
    return (
        <div className="p-3 h-full fixed top-0 z-1000 right-0 w-full bg-white">
            <button onClick={handleClick} className="bg-white">
                <img className="h-5 cursor-pointer w-5 absolute top-5 left-5 md:top-10 md:left-10" src="/src/assets/back.png" alt="Go back" />
            </button>
            <div className="mt-2 overflow-y-auto flex flex-col gap-2 w-full p-2">
                <h1 className="text-2xl">{props.art.title}</h1>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                    <h3>Size :- {props.art.size}</h3>
                    <h3>Category :- {props.art.Currency}</h3>
                    <h3>{props.art.listingType}</h3>
                </div>
                <div className="relative h-auto md:max-h-auto md:w-70 bg-stone-600">
                    <img
                        src={props.showproof ? props.art.proofUrl : props.art.imageUrl}
                        alt={props.art.title}
                        className="w-full h-full "
                    />
                    <span className="absolute top-2.5 left-2.5 bg-black/70 text-white text-xs px-2 py-0.5 rounded">
                        {props.art.size} • {props.art.category}
                    </span>
                    <button
                        onClick={() => props.setShowProof(!props.showproof)}
                        className="absolute cursor-pointer bottom-2.5 right-2.5 bg-white/95 text-stone-900 text-xs font-semibold px-2.5 py-1 rounded-full shadow"
                    >
                        {props.showproof ? "🎨 Final Art" : "✏️ Real Proof"}
                    </button>
                </div>
                <div>Price :- {props.art.price}</div>
                <div>{props.art.description}</div>
            </div>
        </div>
    )
}

export default ArtShowcase
