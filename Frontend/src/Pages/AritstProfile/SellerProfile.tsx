import { useRef, useState } from "react";
import { ARTIST_DATA } from "./dummydata.ts";
import photoCamera from "/src/assets/photo-camera.png";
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
interface sellerProps {
    user: userData,
    artworks: artdata[],
    handleDPEdit: (e: React.ChangeEvent<HTMLInputElement>, file: string | Blob) => void,
    handleEdit: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void,
}
interface rateCard {
    title: string,
    pageSize: string,
    delivaryDays: number,
    face: string,
    price: number,
    currency: string,
}

const SellerProfile = (props: sellerProps) => {
    const [activeTab, setActiveTab] = useState("all"); // 'all' | 'ready_to_ship' | 'reviews'

    const [showproof, setShowProof] = useState<boolean>(false);
    const [isEdit, setEdit] = useState(false);
    const ref = useRef<HTMLInputElement>(null);
    const [previewDp, setPreviewDP] = useState<string | null>(null);
    const [isRateCard, setRateCard] = useState<boolean>(false);
    const [card, setcard] = useState<rateCard>({
        title: "",
        pageSize: "",
        delivaryDays: 0,
        face: "single face",
        price: 0,
        currency: "INR",
    })

    const displayedArtworks = props.artworks.filter((art: artdata) => {
        if (activeTab === "ready_to_ship") return art.listingType === "ready_to_ship";
        return true;
    });

    const handleDPChanges = () => {
        if (ref.current) {
            ref.current.click();
        }
    }

    const handleDPInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            //generate preview;
            const preview = URL.createObjectURL(file);
            setPreviewDP(preview);
            props.handleDPEdit(e, file);
        }
    }

    const editProfile = (
        <>
            <div className="w-full p-5 fixed z-1000 flex items-center justify-start flex-col gap-5 top-17 left-0 h-full bg-[rgba(255,255,255,0.3)] backdrop-blur-[5px]">
                <div className="w-full overflow-y-auto [&::-webkit-scrollbar]:hidden h-[85%] border border-[#ddd] shadow-[0px_0px_10px_#ddd] p-6 bg-white rounded-2xl">
                    <form className="grid grid-cols-1 md:grid-cols-1 gap-2">

                        <label className="w-full flex items-center justify-between">
                            <h1 className="text-lg">Edit Profile</h1>
                            <button onClick={() => {
                                setEdit(!isEdit);
                            }} type="button" className="px-3 p-1 text-[#1d1d1d] rounded-2xl cursor-pointer text-lg bg-[#e0e0e0]">Done</button>
                        </label>

                        <input name="avatar" onChange={(e) => handleDPInput(e)} ref={ref} type="file" className="hidden" />
                        <label htmlFor="imgChange">
                            <button onClick={handleDPChanges} type="button" className="relative overflow-hidden flex items-center justify-center bg-[url('/src/assets/photo-camera.png')] h-30 border border-[#ddd] cursor-pointer w-30 rounded-full bg-gray-100">
                                <img className="h-full w-full absolute opacity-25" src={previewDp ? previewDp : props.user.avatar} alt="profile photo" />
                                <img className="h-10 w-10" src={photoCamera} alt="profile photo" />
                            </button>
                        </label>
                        <br />
                        <label className="shrink-0 flex flex-col gap-2" htmlFor="name">
                            Name
                            <input onChange={props.handleEdit} name={"name"} value={props.user.name} spellCheck={false} type="text" id="name" className="p-2 rounded-[5px] border border-[#ddd]" placeholder="Enter name" />
                        </label>
                        <label className="shrink-0 flex flex-col gap-2" htmlFor="username">
                            Username
                            <input onChange={props.handleEdit} name="username" value={props.user.username} spellCheck={false} type="text" id="username" className="p-2 rounded-[5px] border border-[#ddd]" placeholder="Change username" />
                        </label>
                        <label className="shrink-0 flex flex-col gap-2" htmlFor="cityname">
                            City/Town
                            <input onChange={props.handleEdit} name="city" value={props.user.city} spellCheck={false} type="text" id="cityname" className="p-2 rounded-[5px] border border-[#ddd]" placeholder="Enter city name" />
                        </label>
                        <label className="shrink-0 flex flex-col gap-2" htmlFor="bio">
                            Bio
                            <textarea onChange={props.handleEdit} name="bio" value={props.user.bio} placeholder="Enter your Bio here" className="border resize-none rounded-lg p-2 h-20 border-[#ddd]" id="bio"></textarea>
                        </label>
                        <label htmlFor="shrink-0 interested  fields">
                            Select your interests
                            <select className="p-2 shrink-0 " multiple={true} name="interests" id="interests">
                                <option className="p-1" value="Sketching">Sketching</option>
                                <option className="p-1" value="Painting">Painting</option>
                                <option className="p-1" value="Oil painting">Oil Painting</option>
                                <option className="p-1" value="Charcol">Charcol</option>
                            </select>
                        </label>
                        <hr className="border-[#ddd]" />
                        <label className="shrink-0 flex w-full justify-between " htmlFor="orders">
                            <span className="text-lg">Taking Custom Orders</span>
                            <select className="p-1 focus:outline-0 shrink-0 " name="orders" id="orders">
                                <option className="p-1" value="Sketching">Yes</option>
                                <option className="p-1" value="Painting">No</option>
                            </select>
                        </label>
                        <br />
                        <label htmlFor="DelivaryDays">
                            Average Delivary Days
                        </label>
                        <input onChange={props.handleEdit} name="avgDeliveryDays" value={props.user.avgDeliveryDays} spellCheck={false} type="number" id="DelivaryDays" className="p-2 rounded-[5px] border border-[#ddd]" placeholder="Enter average delivary days" />

                    </form>
                </div>
            </div>
        </>
    )

    const handleCreateRateCard = async () => {
        setRateCard(!isRateCard);
        try {
            const response = await fetch("http://localhost:3000/RateCard", {
                headers: { "Content-Type": "application/json" },
                method: "POST",
                body: JSON.stringify([{
                    ...card
                }]),
                credentials: "include",
            })
            if (response) {
                const data = await response.json();
                if (data.success) {
                    alert("Card successfully created!");
                }
            }

        } catch (err) {
            console.log(err);
        }
    }
    const handleCardDetailsChanges = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const newCard = {
            ...card,
            [e.target.name]: e.target.value,
        }

        setcard(newCard)
    }
    const rateCardDiv = (
        <>
            <div className="fixed top-0 left-0 h-full w-full flex  items-center justify-center bg-[rgba(0,0,0,0.5)] z-10">
                <div className="relative pt-12 pb-12 p-3 md:max-w-120 w-[90%] bg-[#f5f5f5] flex flex-col gap-2 md:grid md:grid-cols-2 rounded-2xl">
                    <button onClick={() => {
                        setRateCard(!isRateCard);
                    }} className="cursor-pointer z-11 absolute top-2 left-2">
                        <img className="h-5 w-5 " src="/src/assets/back.png" alt="" />
                    </button>
                    <h1 className="text-center absolute w-full mb-5 font-bold">Create Your Rate Card</h1>
                    <label htmlFor="Title" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">Title</span>
                        <input name="title" onChange={handleCardDetailsChanges} required className="p-1 focus:outline-0 border border-[#ddd] rounded-[5px]" type="text" placeholder="Add Title" />
                    </label>
                    <label htmlFor="Pagesize" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">PageSize</span>
                        <select name="pageSize" defaultValue={"A4 (8.3 x 11.7 in)"} onChange={handleCardDetailsChanges} required className="p-1 border border-[#ddd] rounded-lg cursor-pointer" id="pagesize">
                            <option className="cursor-pointer" value="A4 (8.3 x 11.7 in)">A4 (8.3 x 11.7 in)</option>
                            <option className="cursor-pointer" value="A3 (11.7 x 16.5 in)">A3 (11.7 x 16.5 in)</option>
                            <option className="cursor-pointer" value="A4">A4</option>
                            <option className="cursor-pointer" value="A3">A3</option>
                            <option className="cursor-pointer" value="A1">A1</option>
                        </select>
                    </label>
                    <label htmlFor="Delivary days" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">Delivary days</span>
                        <input name="delivaryDays" onChange={handleCardDetailsChanges} required className="p-1 focus:outline-0 border border-[#ddd] rounded-[5px]" type="number" placeholder="Add Delivary Days" />
                    </label>
                    <label htmlFor="face" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">Face</span>
                        <input name="face" onChange={handleCardDetailsChanges} required className="p-1 focus:outline-0 border border-[#ddd] rounded-[5px]" type="text" placeholder="ex:- signle face" />
                    </label>
                    <label htmlFor="Price" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">Price</span>
                        <input name="price" onChange={handleCardDetailsChanges} required className="p-1 focus:outline-0 border border-[#ddd] rounded-[5px]" type="number" placeholder="Add price" />
                    </label>
                    <label htmlFor="currency" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">Currency</span>
                        <select name="currency" onChange={handleCardDetailsChanges} required className="p-1 border border-[#ddd] rounded-lg cursor-pointer" id="currency">
                            <option className="cursor-pointer" value="INR">INR</option>
                            <option className="cursor-pointer" value="USD">USD</option>
                        </select>
                    </label>
                    <button type="button" onClick={handleCreateRateCard} className="p-2 cursor-pointer bg-red-500 absolute bottom-2 right-2 text-white rounded-[10px]">Create Card</button>
                </div>

            </div>
        </>
    )
    const EditRateCard = () => {
        setRateCard(!isRateCard);
    }
    return (
        <>
            <div className="min-h-screen bg-stone-50 text-stone-900 pb-16">
                {isEdit ? editProfile : ""}
                <div className="w-full text-end lg:px-10 pt-2 px-5">
                    <button onClick={() => {
                        setEdit(!isEdit);
                    }} className="border-0 cursor-pointer p-2 rounded-lg bg-gray-200">edit profile</button>
                </div>

                <div className="max-w-5xl mx-auto px-6 pt-8">
                    {/* 1. Artist Profile Header */}
                    <div className="bg-white rounded-2xl border border-stone-200 p-6 md:p-8 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                        <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                            <img
                                src={props.user.avatar}
                                alt={props.user.name}
                                className="w-20 h-20 rounded-full object-cover border-2 border-amber-600"
                            />
                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <h1 className="text-2xl font-bold text-stone-900">{props.user.name}</h1>
                                    <span className="text-xs bg-green-100 text-green-800 px-2.5 py-0.5 rounded-full font-semibold">
                                        ✓ {props.user.completedOrdersCount} Orders Completed
                                    </span>
                                </div>
                                <p className="text-sm text-stone-500 mt-0.5">
                                    @{props.user.username} • 📍 {props.user.city}
                                </p>
                                <p className="text-sm text-stone-700 mt-3 max-w-xl leading-relaxed">
                                    {props.user.bio}
                                </p>
                                <div className="flex flex-wrap gap-2 mt-3">
                                    {ARTIST_DATA.artStyles.map((style) => (
                                        <span
                                            key={style}
                                            className="text-xs bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded-md"
                                        >
                                            {style}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Primary CTA Box */}
                        <div className="w-full md:w-auto bg-stone-50 p-4 rounded-xl border border-stone-200 text-center">
                            <span className="inline-block text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded mb-2">
                                {props.user.isAvailableForCustom ? "🟢 Taking Custom Orders" : "🔴 Slots Full"}
                            </span>
                            <button className="w-full bg-amber-700 hover:bg-amber-800 text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition shadow-sm">
                                Order Custom Sketch
                            </button>
                            <p className="text-[11px] text-stone-500 mt-2">
                                100% Safe Payment • Rough Outline Preview
                            </p>
                        </div>
                    </div>

                    {/* 2. Custom Sketch Rate Card (Transparent Pricing) */}
                    <section className="mt-8 relative">
                        <h2 className="text-lg font-bold text-stone-900 mb-3">
                            📋 Custom Artworks Available in size.
                        </h2>
                        <button onClick={EditRateCard} className="absolute cursor-pointer top-0 right-0">
                            <img className="h-5 w-5" src="/src/assets/edit.png" alt="" />
                        </button>
                        {isRateCard ? rateCardDiv : ""}
                        <div className="grid grid-cols-1 overflow-x-auto sm:grid-cols-3 gap-4">
                            {ARTIST_DATA.rateCard.map((tier, index) => (
                                <div
                                    key={index}
                                    className="bg-white shrink-0 p-4 rounded-xl border border-stone-200 flex flex-col justify-between hover:border-amber-500 transition"
                                >
                                    <div>
                                        <div className="flex justify-between items-center">
                                            <span className="font-bold text-stone-900">{tier.size}</span>
                                            <span className="font-bold text-amber-700 text-lg">₹{tier.price}</span>
                                        </div>
                                        <p className="text-xs text-stone-600 mt-1">{tier.faces}</p>
                                    </div>
                                    <div className="mt-4 pt-2 border-t border-stone-100 flex justify-between items-center">
                                        <span className="text-xs text-stone-500">⏱️ {tier.days} Days</span>
                                        <button className="text-xs font-semibold text-amber-700 hover:underline">
                                            Select & Book →
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 3. Tabs: Portfolio & Reviews */}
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
                                All Artworks ({props.artworks.length});
                            </button>
                            <button
                                onClick={() => setActiveTab("ready_to_ship")}
                                className={`pb-3 text-sm font-semibold border-b-2 transition ${activeTab === "ready_to_ship"
                                    ? "border-amber-700 text-amber-700"
                                    : "border-transparent text-stone-500 hover:text-stone-800"
                                    }`}
                            >
                                Ready to Buy ()
                            </button>
                            <button
                                onClick={() => setActiveTab("reviews")}
                                className={`pb-3 text-sm font-semibold border-b-2 transition ${activeTab === "reviews"
                                    ? "border-amber-700 text-amber-700"
                                    : "border-transparent text-stone-500 hover:text-stone-800"
                                    }`}
                            >
                                Buyer Reviews ({props.artworks.length})
                            </button>
                        </div>

                        {/* Tab Content */}
                        {activeTab !== "reviews" ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {displayedArtworks.map((art) => {


                                    return (
                                        <div

                                            className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm"
                                        >
                                            <div className="relative h-64 bg-stone-200">
                                                <img
                                                    src={showproof ? art.proofUrl : art.imageUrl}
                                                    alt={art.title}
                                                    className="w-full h-full object-cover"
                                                />
                                                <span className="absolute top-2.5 left-2.5 bg-black/70 text-white text-xs px-2 py-0.5 rounded">
                                                    {art.size} • {art.category}
                                                </span>
                                                <button
                                                    onClick={() => setShowProof(!showproof)}
                                                    className="absolute bottom-2.5 right-2.5 bg-white/95 text-stone-900 text-xs font-semibold px-2.5 py-1 rounded-full shadow"
                                                >
                                                    {showproof ? "🎨 Final Art" : "✏️ Real Proof"}
                                                </button>
                                            </div>
                                            <div className="p-4 flex justify-between items-center">
                                                <div>
                                                    <h3 className="font-semibold text-sm text-stone-900">{art.title}</h3>
                                                    <span className="text-xs text-stone-500">
                                                        {art.listingType === "ready_to_ship" ? "Original Available" : "Portfolio Sample"}
                                                    </span>
                                                </div>
                                                <span className="font-bold text-amber-700">₹{art.price}</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {ARTIST_DATA.reviews.map((rev) => (
                                    <div key={rev.id} className="bg-white p-5 rounded-xl border border-stone-200">
                                        <div className="flex justify-between items-center">
                                            <span className="font-bold text-sm">{rev.buyerName}</span>
                                            <span className="text-xs text-stone-400">{rev.date}</span>
                                        </div>
                                        <div className="text-amber-500 text-sm my-1">{"★".repeat(rev.rating)}</div>
                                        <p className="text-sm text-stone-700">{rev.comment}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </>
    )
}

export default SellerProfile
