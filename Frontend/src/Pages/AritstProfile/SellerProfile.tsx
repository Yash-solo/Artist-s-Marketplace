import { useState } from "react";
import { ARTIST_DATA } from "./dummydata.ts";
import EditProfile from "./EditProfile.tsx";
import RateCard from "../../features/RatingCard/RateCard.tsx";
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

const SellerProfile = (props: sellerProps) => {
    const [activeTab, setActiveTab] = useState("all"); // 'all' | 'ready_to_ship' | 'reviews'

    const [showproof, setShowProof] = useState<boolean>(false);
    const [isEdit, setEdit] = useState(false);
    const displayedArtworks = props.artworks.filter((art: artdata) => {
        if (activeTab === "ready_to_ship") return art.listingType === "ready_to_ship";
        return true;
    });

    const editProfile = (
        <>
            <EditProfile handleDPEdit={props.handleDPEdit} setEdit={setEdit} isEdit={isEdit} user={props.user} handleEdit={props.handleEdit} />
        </>
    )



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
                    <RateCard />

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
