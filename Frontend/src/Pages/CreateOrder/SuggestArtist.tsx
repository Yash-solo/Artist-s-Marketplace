import { useSearchParams } from "react-router-dom"
import { useEffect, useState } from "react";
import SuggestCard from "../../features/SuggestArtistCard/SuggestCard.tsx";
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
interface RequestData {
    ArtistAcAll: userData[],
    ArtistAcDeliveryDays: userData[],
    ArtistAcPage: userData[],
    BudgetArtist: userData[],
    StyleArtists: userData[],
}
const SuggestArtist = () => {
    const [suggestAritstParams] = useSearchParams();
    const [StateData, setStateData] = useState<RequestData>();

    useEffect(() => {
        const params = Object.fromEntries(suggestAritstParams.entries());//convert string in list of key value pares & then convert it into object
        async function getSuggestion() {
            const response = await fetch("http://localhost:3000/SuggestArtist", {
                method: "POST",
                credentials: "include",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify(params)//make a valid json string of params
            })
            if (response.ok) {
                const data = await response.json();
                console.log(data);
                setStateData(data);
            }
        }
        getSuggestion();
    }, [suggestAritstParams])

    const AllConditionArt = StateData?.ArtistAcAll?.map((artist) => {
        return <SuggestCard Name={artist.name} avatar={artist.avatar} />
    })

    const ArtistinBudget = StateData?.BudgetArtist?.map((artist) => {
        return <SuggestCard Name={artist.name} avatar={artist.avatar} />
    })

    const ArtistInStyle = StateData?.StyleArtists?.map((artist) => {
        return <SuggestCard Name={artist.name} avatar={artist.avatar} />
    })

    const ArtistAcPageSize = StateData?.ArtistAcPage?.map((artist) => {
        return <SuggestCard Name={artist.name} avatar={artist.avatar} />
    })
    return (
        <div className="p-2 h-screen overflow-y-auto w-full">
            <div className="p-2 w-full flex flex-col gap-2">
                <div className="py-3 font-semibold text-[#4e4e4e] font-['poppins',serif] text-2xl h-auto  w-full rounded-4xl">
                    Choose any artist now and send him the offer to make custom Art.
                </div>
                <div className="w-full py-2 gap-2 flex flex-col ">
                    <h1 className="text-lg font-semibold"> Top Best Artist According your query</h1>

                    <div className="flex items-center py-2 w-full [&::-webkit-scrollbar]:hidden overflow-x-auto justify-start gap-2">
                        {AllConditionArt}
                    </div>
                </div>

                <div className="w-full py-2 gap-2 flex flex-col ">
                    <h1 className="text-lg font-semibold"> Top Artist in your Style</h1>

                    <div className="flex items-center py-2 w-full [&::-webkit-scrollbar]:hidden overflow-x-auto justify-start gap-2">
                        {ArtistInStyle}
                    </div>
                </div>

                <div className="w-full py-2 gap-2 flex flex-col ">
                    <h1 className="text-lg font-semibold"> Top Best Artist According your Budget</h1>

                    <div className="flex items-center py-2 w-full [&::-webkit-scrollbar]:hidden overflow-x-auto justify-start gap-2">
                        {ArtistinBudget}
                    </div>
                </div>

                <div className="w-full py-2 gap-2 flex flex-col ">
                    <h1 className="text-lg font-semibold"> Top Best Artist According Page Size</h1>

                    <div className="flex items-center py-2 w-full [&::-webkit-scrollbar]:hidden overflow-x-auto justify-start gap-2">
                        {ArtistAcPageSize}
                    </div>
                </div>

                <div className="w-full py-2 gap-2 flex flex-col ">
                    <h1 className="text-lg font-semibold"> Top Artist Deliver artwork within your prefer days</h1>

                    <div className="flex items-center py-2 w-full [&::-webkit-scrollbar]:hidden overflow-x-auto justify-start gap-2">
                        {ArtistAcPageSize}
                    </div>
                </div>
            </div>
        </div >
    )
}

export default SuggestArtist
