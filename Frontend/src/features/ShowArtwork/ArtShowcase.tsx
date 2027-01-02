import { FaArrowLeftLong } from "react-icons/fa6";
import { Badge } from "flowbite-react";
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
        <>
            <div className="w-full  h-screen bg-white overflow-y-auto [&::-webkit-scrollbar]:hidden  fixed top-0 left-0 z-1000">
                <div className="w-full p-3 flex md:border-b-0 border-b border-b-[#ddd] items-start">
                    <FaArrowLeftLong onClick={handleClick} className="h-5 w-5 cursor-pointer" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 md:px-15 lg:px-25">
                    <div className="md:flex md:flex-row-reverse">
                        <div className="relative w-full max-h-100 min-h-90  border-b border-b-[#ddd] p-1 flex items-center overflow-hidden justify-center">
                            <img className="h-full object-fit" src={props.art.proofUrl} alt="" />
                            <Badge style={{ color: "white", backgroundColor: "rgba(0,0,0,0.5)" }} className="absolute top-1.5 left-1.5 ">{props.art.size}</Badge>
                        </div>
                        <div className="flex md:max-h-100 md:min-h-90 overflow-y-auto md:border-r md:pr-2 md:border-r-[#b8b8b8] md:flex-col border-b border-b-[#dddddd] items-center p-2 gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden">
                            <div className="h-15 shrink-0 p-1 w-15 rounded-[10px] border-2 border-[#999999]">
                                <img className="h-full w-full object-cover" src={props.art.imageUrl} alt="" />
                            </div>
                            <div className="h-15 shrink-0 p-1 w-15 rounded-[10px] border-2 border-[#2f2f2f]">
                                <img className="h-full w-full object-cover" src={props.art.proofUrl} alt="" />
                            </div>
                            <div className="h-15 shrink-0 p-1 w-15 rounded-[10px] border-2 border-[#999999]">
                                <img className="h-full w-full object-cover" src={props.art.imageUrl} alt="" />
                            </div>
                            <div className="h-15 shrink-0 p-1 w-15 rounded-[10px] border-2 border-[#999999]">
                                <img className="h-full w-full object-cover" src={props.art.imageUrl} alt="" />
                            </div>
                            <div className="h-15 shrink-0 p-1 w-15 rounded-[10px] border-2 border-[#999999]">
                                <img className="h-full w-full object-cover" src={props.art.imageUrl} alt="" />
                            </div>

                            <div className="h-15 shrink-0 p-1 w-15 rounded-[10px] border-2 border-[#999999]">
                                <img className="h-full w-full object-cover" src={props.art.imageUrl} alt="" />
                            </div>
                            <div className="h-15 shrink-0 p-1 w-15 rounded-[10px] border-2 border-[#999999]">
                                <img className="h-full w-full object-cover" src={props.art.imageUrl} alt="" />
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="flex p-2 flex-col gap-1">
                            <h1 className="text-2xl font-semibold">{props.art.title}</h1>
                            <p className="text-md">{props.art.description}</p>
                            <div className="w-full flex gap-1.5 ">
                                <Badge className="px-2 md:px-5 p-1" color="green">{props.art.category}</Badge>
                                <Badge className="px-2 md:px-5 p-1" color="green">{props.art.listingType}</Badge>
                            </div>
                            {props.art.price !== 0 ? <div className="flex mt-1 items-center gap-10">
                                <h1 className="text-2xl font-semibold">Price</h1>
                                <h1 className="text-2xl font-semibold">{props.art.price}{props.art.Currency === "USD" ? " $" : " ₹"}</h1>
                            </div> : ""}
                            <div className="flex md:flex-row flex-col mt-2 gap-2">
                                <button className="p-2 cursor-pointer px-3 w-full text-md border border-[#2f2f2f] rounded-[9px]">Talk to Artist</button>
                                {props.art.isSold ? <button className="p-2 cursor-pointer px-3 w-full text-md bg-amber-300 rounded-[9px]">Buy Now</button> : ""}
                            </div>
                            <div className="about artists p-2">
                                <div className="w-full flex items-center gap-2 rounded-lg p-1.5 border border-[#989898]">
                                    <div className="h-10 w-10 ">
                                        <img className="object-cover h-full w-full rounded-[50%]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy8iidV1d5ZZgnTDQYbtxjqoAFBhEUAjxgLLkk45LIZtAWui7bSwJ02ufH&s=10" alt="" />
                                    </div>
                                    <div className="flex flex-col gap-0.5">
                                        <h1 className="text-xl">Yashraj Bhati</h1>
                                        <p className="text-sm">Yashraj_02</p>
                                    </div>
                                    <div className="flex">
                                        <Badge color={"success"} className="px-2">Verified</Badge>
                                    </div>
                                </div>
                            </div>
                            <div className="p-2">
                                <div className="p-1.5 flex flex-col text-[#141414] gap-1 border rounded-2xl border-[#a2a2a2]">
                                    <h1 className="font-semibold ">Information about Art</h1>
                                    <p>Name - {props.art.title}</p>
                                    <p>Size - {props.art.size}</p>
                                    <p>Listing Type - {props.art.listingType}</p>
                                    <p>Currency - {props.art.Currency}</p>
                                    <p>Category - {props.art.category}</p>
                                    <p>Made by - Yashraj_02</p>
                                </div>
                            </div>
                            <div className="p-2 border rounded-2xl border-[#ddd]">
                                <h1 className="text-lg mb-2 font-semibold">Reviews</h1>
                                <div className="flex flex-col mask-[linear-gradient(to_bottom,white,white,white,transparent_99%)] gap-2">
                                    <div className="flex flex-col border-b border-b-[#ddd] gap-0.5">
                                        <div className="flex gap-2">
                                            <h1>Yashraj_01</h1>
                                            <p>⭐⭐⭐⭐⭐</p>
                                        </div>
                                        <div className="flex gap-1">
                                            <div className="h-10 w-10 overflow-hidden rounded-[10px]"   >
                                                <img className="object-fit" src={props.art.imageUrl} alt="" />
                                            </div>
                                        </div>
                                        <p>The product is so cool and great</p>
                                    </div>
                                    <div className="flex flex-col mb-5 gap-0.5">
                                        <div className="flex gap-2">
                                            <h1>Spidy</h1>
                                            <p>⭐⭐⭐</p>
                                        </div>
                                        <div className="flex gap-1">
                                            <div className="h-10 w-10 overflow-hidden rounded-[10px]"   >
                                                <img className="object-fit" src={props.art.proofUrl} alt="" />
                                            </div>
                                        </div>
                                        <p>The product is so wonderfull I am so happy to buy this I recommend you to buy this at least once </p>
                                    </div>
                                </div>
                                <button className="text-center cursor-pointer font-semibold text-[#4e4e4e]">View More Reviews</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="w-full p-2 overflow-x-auto [&::-webkit-scrollbar]:hidden">

                </div>
            </div>
        </>
    )
}

export default ArtShowcase
