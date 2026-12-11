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
    const handleBuy = () => {
        alert("handleBuy");
    }
    return (
        <div className="p-3 h-full lg:px-25 fixed top-0 z-1000 right-0 w-full bg-white">
            <button onClick={handleClick} className="bg-white">
                <img className="h-5 cursor-pointer w-5 absolute top-5 left-5 md:top-5 md:left-10" src="/src/assets/back.png" alt="Go back" />
            </button>
            <div className="mt-2 overflow-y-auto font-['Mozilla_Headline',sans-serif] flex flex-col gap-2 w-full p-2">
                <h1 className="text-3xl font-bold">{props.art.title}</h1>
                <div className="grid mb-5 grid-cols-2 gap-3 md:grid-cols-3">
                    <h3 className="p-1 px-2 rounded-2xl bg-[rgba(255,231,49,0.5)]">Size :- {props.art.size}</h3>
                    <h3 className="p-1 px-2 rounded-2xl bg-[rgba(176,199,0,0.5)]">Category :- {props.art.Currency}</h3>
                    <h3 className="p-1 px-2 rounded-2xl bg-[rgba(192,112,0,0.5)]">{props.art.listingType}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2">

                    <div className="relative h-auto  rounded-2xl border border-[#000000] md:max-h-auto md:w-70 bg-stone-600">
                        <img
                            src={props.showproof ? props.art.proofUrl : props.art.imageUrl}
                            alt={props.art.title}
                            className="w-full h-full  rounded-2xl"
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
                    <div className="flex flex-col gap-2">
                        <h1 className="mt-5 text-2xl font-semibold">Price :- {props.art.price}</h1>
                        <h1>{props.art.description}</h1>
                        {props.art.isSold ? <>
                            <button onClick={handleBuy} className="cursor-pointer hover:-translate-y-0.5 transform transition-all duration-200 ease-in-out mt-5 p-2 md:w-1/2 rounded-2xl text-white text-2xl bg-[#973a00]">Buy Now</button>
                        </> : ""}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ArtShowcase
