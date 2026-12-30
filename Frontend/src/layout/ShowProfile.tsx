import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom";
import InnerRateCard from "../features/RatingCard/InnerRateCard";
import ArtCard from "../Componants/ArtCard";
import { nanoid } from "nanoid";
import { Button } from "flowbite-react";
import ChatUI from "./ChatUI";

interface propsData {
    name: string | undefined,
    userId?: string,
    username: string | undefined,
    isSuggest?: boolean,
    setProfileshow?: (val: boolean) => void
}
interface userData {
    avatar?: string,
    avgDeliveryDays?: number,
    bio?: string,
    city?: string,
    completedOrdersCount?: number,
    createdAt?: string,
    email?: string,
    isAvailableForCustom?: boolean,
    name?: string,
    role?: string,
    updatedAt?: string,
    username?: string,
    __v?: number,
    _id?: string,
}
interface singleRateCard {
    DelivaryDays: number,
    PageSize: string,
    currency: string,
    price: number,
    category: string,
    title: string,
    __v?: number,
    _id?: string,
}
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
interface positionType {
    x: number,
    y: number,
}
const ShowProfile = (props: propsData) => {
    const [userSearchParams] = useSearchParams();
    const [activeTab, setActiveTab] = useState("all"); // 'all' | 'ready_to_ship' | 'reviews'
    const [message, setisMessage] = useState<boolean>(false);
    const [user, setuser] = useState<userData>({});
    const [rateCard, setRateCard] = useState<singleRateCard[]>([]);
    const [artworks, setArtworks] = useState<artdata[]>([]);

    //for grabbing div
    const [isDragging, setDragging] = useState<boolean>(false);
    const [offset, setOffset] = useState<positionType>({ x: 0, y: 0 });
    const [pos, setpos] = useState<positionType>({ x: 0, y: 0 });
    const handleMessage = () => {
        setisMessage(true);
    }

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        setDragging(true);

        e.currentTarget.setPointerCapture(e.pointerId);

        setOffset({
            x: e.clientX - pos.x,
            y: e.clientY - pos.y
        })
    }
    const handlePointerUp = () => {
        setDragging(false);
    }
    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!isDragging) return

        setpos({
            x: e.clientX - offset.x,
            y: e.clientY - offset.y
        })
    }

    const isChat = (
        <>
            <div style={{
                transform: `translate(${pos.x}px,${pos.y}px)`,
                touchAction: "none",
            }} className="fixed  z-1000 top-0 md:h-150 md:w-100  md:top-[20%] md:left-[40%] lg:top-[20%] lg:left-[60%] h-full w-full left-0 p-3 shadow-[0px_0px_10px_#ddd] border border-[#ddd] rounded-3xl bg-white   lg:h-120 lg:w-90">
                <div
                    onPointerDown={handlePointerDown}
                    onPointerUp={handlePointerUp}
                    onPointerMove={handlePointerMove}
                    className="w-full absolute cursor-grab hidden md:flex select-none active:cursor-grabbing rounded-[20px_20px_0px_0px] top-0 left-0 text-[#ddd] h-5 bg-[#ddd]">.</div>
                <ChatUI setSeeMessage={setisMessage} name={user.name ? user.name : ""} avatar={user.avatar ? user.avatar : ""} username={user.username ? user.username : ""} nextPerson={user._id ? user._id : "none"} />
            </div>
        </>
    )

    useEffect(() => {
        userSearchParams.set("name", props.name ? props.name : "");
        userSearchParams.set("username", props.username ? props.username : "");

        async function getArtProfileData() {
            try {
                //send data via query paramiters
                const response = await fetch(`http://localhost:3000/ArtistDataByName?${userSearchParams}`);

                if (response.ok) {
                    const data = await response.json();
                    if (data.success) {
                        const newUserData = data.UserProfile;
                        const rateCardData = data.RateCardData;
                        const userArtworks = data.Artworks;

                        setArtworks(userArtworks);
                        setRateCard(rateCardData);
                        setuser(newUserData);
                    }

                }
            } catch (err) {
                if (err instanceof Error) {
                    console.log(err.message);
                } else {
                    console.log(err);
                }
            }
        }
        getArtProfileData();

    }, [userSearchParams, props.name, props.username]);

    const RateCards = rateCard.map((card) => {
        return <InnerRateCard key={nanoid()} category={card.category} DelivaryDays={card.DelivaryDays} title={card.title} price={card.price} currency={card.currency} PageSize={card.PageSize} />
    })

    const handleClick = () => {
        props.setProfileshow?.(false);
    }

    //for rendering artworks on profile
    const renderArtworks = artworks.map((art) => {
        return <ArtCard key={nanoid()} art={art} />
    })

    //for rendering ready_to_ship artworks
    const filterShipArtwork = artworks.filter((art) => {
        return art.listingType === "ready_to_ship";
    })

    const renderShipArtwork = filterShipArtwork.map((art) => {
        return <ArtCard key={nanoid()} art={art} />
    })

    return (
        <div className={` w-full md:px-25 h-full p-3 font-['Mozilla_Headline',sans-serif] flex flex-col gap-2 bg-white ${props.isSuggest ? "" : "fixed top-0 left-0 "} z-1000 `}>
            {message ? isChat : ""}

            <div className="flex gap-2 p-2 border-b border-b-[#ddd]">
                <button onClick={handleClick} className="bg-white ">
                    <img className="h-7 cursor-pointer w-7 md:top-5 md:left-10" src="/src/assets/back.png" alt="Go back" />
                </button>
                <h1 className="text-2xl">{user.username}</h1>
                <h2>{user.role}</h2>
            </div>

            <div className="py-2 overflow-y-auto [&::-webkit-scrollbar]:hidden flex flex-col gap-4">
                {/* Image and Small detail */}
                <div className="grid grid-cols-2 gap-5">
                    <img className="rounded-[50%] h-35 w-35 border-2 border-[#ff0842] object-cover" src={user.avatar} alt="Profile picture" />
                    <div className="flex flex-col gap-2 items-center justify-center text-center">
                        <ul className="flex items-center px-2 p-1 justify-around gap-4 w-full rounded-2xl bg-amber-200">
                            <li className="text-sm">Order completed</li>
                            <li className="text-sm">{user.completedOrdersCount}</li>
                        </ul>
                        <ul className="flex items-center px-2 p-1 justify-around gap-4 w-full rounded-2xl bg-blue-200">
                            <li className="text-sm">Available custom</li>
                            <li className="text-sm">{user.isAvailableForCustom ? "Yes" : "No"}</li>
                        </ul>
                        <ul className="flex items-center px-1 p-1 justify-around gap-4 w-full rounded-2xl bg-red-200">
                            <li className="text-sm">Average Delivary</li>
                            <li className="text-sm">{user.avgDeliveryDays} days</li>
                        </ul>
                    </div>
                </div>

                {/* Small Details */}
                <div className="flex flex-col gap-2">
                    <h1 className="text-xl">{user.name}</h1>
                    <h3 className="text-[17px]">{user.bio}</h3>
                    <h3 className="text-[17px]">Location - {user.city}</h3>
                </div>
                <div className="py-2 md:p-2 flex items-center justify-start gap-5">
                    <Button onClick={handleMessage} className="cursor-pointer hover:scale-102 hover:-translate-y-0.5 px-7 transform transition-all duration-150 bg-linear-to-r border border-[#111111] text-md text-[#111111] from-amber-200 via-blue-200 to-pink-200 ease-in-out">Message</Button>
                </div>
                {/* Render Art Cards */}
                <div className={`grid grid-cols-1 ${props.isSuggest ? "md:grid-cols-1" : "md:grid-cols-3"} gap-2 `}>
                    {RateCards}
                </div>

                <section className="mt-10">
                    <div className="flex gap-6 border-b border-stone-200 mb-6">
                        <button
                            onClick={() => {
                                setActiveTab("all")
                            }}
                            className={`pb-3 text-sm font-semibold border-b-2 transition ${activeTab === "all"
                                ? "border-amber-700 text-amber-700"
                                : "border-transparent text-stone-500 hover:text-stone-800"
                                }`}
                        >
                            All Artworks ({artworks.length});
                        </button>
                        <button
                            onClick={() => setActiveTab("ready_to_ship")}
                            className={`pb-3 text-sm font-semibold border-b-2 transition ${activeTab === "ready_to_ship"
                                ? "border-amber-700 text-amber-700"
                                : "border-transparent text-stone-500 hover:text-stone-800"
                                }`}
                        >
                            Ready to Buy ({1})
                        </button>
                        <button
                            onClick={() => setActiveTab("reviews")}
                            className={`pb-3 text-sm font-semibold border-b-2 transition ${activeTab === "reviews"
                                ? "border-amber-700 text-amber-700"
                                : "border-transparent text-stone-500 hover:text-stone-800"
                                }`}
                        >
                            Buyer Reviews ({artworks.length})
                        </button>
                    </div>

                    {/* Tab Content */}
                    {activeTab === "reviews" ? <>reviews</> : ""}

                    {activeTab === "ready_to_ship" ?
                        <div className={`w-full h-auto grid grid-cols-3 ${props.isSuggest ? "md:grid-cols-3" : "md:grid-cols-5"}  gap-1`}>
                            {renderShipArtwork}
                        </div>
                        : ""}

                    {activeTab === "all" ? <>
                        <div className={`w-full h-auto grid grid-cols-3 ${props.isSuggest ? "md:grid-cols-3" : "md:grid-cols-5"}  gap-1`}>
                            {renderArtworks}
                        </div>
                    </> : ""}
                </section>
            </div>
        </div>
    )
}

export default ShowProfile
