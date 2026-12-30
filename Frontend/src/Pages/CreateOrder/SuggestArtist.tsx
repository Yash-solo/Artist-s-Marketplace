import { useLocation, useSearchParams } from "react-router-dom"
import { useEffect, useState } from "react";
import { nanoid } from "nanoid";
import ShowProfile from "../../layout/ShowProfile.tsx";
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
interface showProfileData {
    name: string | undefined,
    username: string | undefined,
}
const SuggestArtist = () => {
    const [suggestAritstParams] = useSearchParams();

    const location = useLocation();

    const [StateData, setStateData] = useState<RequestData>();
    const [SeeProfile, setProfile] = useState<boolean>(false);
    const [ShowProfileData, setProfileData] = useState<showProfileData>({
        name: StateData?.ArtistAcAll[0]?.name,
        username: StateData?.ArtistAcAll[0]?.username,
    });

    const [isSuggest] = useState<boolean>(true);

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
        return <SuggestCard key={nanoid()} refFile={location.state?.refFile} username={artist.username ? artist.username : ""} setProfileData={setProfileData} setShowProfile={setProfile} Name={artist.name} avatar={artist.avatar} />
    })

    const ArtistinBudget = StateData?.BudgetArtist?.map((artist) => {
        return <SuggestCard key={nanoid()} refFile={location.state?.refFile} username={artist.username ? artist.username : ""} setProfileData={setProfileData} setShowProfile={setProfile} Name={artist.name} avatar={artist.avatar} />
    })

    const ArtistInStyle = StateData?.StyleArtists?.map((artist) => {
        return <SuggestCard key={nanoid()} refFile={location.state?.refFile} username={artist.username ? artist.username : ""} setProfileData={setProfileData} setShowProfile={setProfile} Name={artist.name} avatar={artist.avatar} />
    })

    const ArtistAcPageSize = StateData?.ArtistAcPage?.map((artist) => {
        return <SuggestCard key={nanoid()} refFile={location.state?.refFile} username={artist.username ? artist.username : ""} setProfileData={setProfileData} setShowProfile={setProfile} Name={artist.name} avatar={artist.avatar} />
    })
    return (
        <>
            <div className="flex flex-col md:flex-row gap-2">

                <div className={`p-2 h-screen overflow-y-auto [&::-webkit-scrollbar]:hidden transform transition-all duration-200 ease-in-out ${SeeProfile ? "md:w-155" : "md:w-full"} w-full `}>
                    <div className="p-2 w-full flex flex-col gap-2">
                        <div className="py-3 font-semibold text-[#4e4e4e] font-['poppins',serif] text-2xl h-auto  w-full rounded-4xl">
                            Choose any artist now and send him the offer to make custom Art.
                        </div>
                        {AllConditionArt?.length !== 0 ? <div className="w-full py-2  gap-2 flex flex-col ">
                            <h1 className="text-lg font-semibold"> Top Best Artist According your query</h1>

                            <div className="flex items-center p-2 w-full [&::-webkit-scrollbar]:hidden overflow-x-auto justify-start gap-2">
                                {AllConditionArt}
                            </div>
                        </div> : ""}

                        {ArtistInStyle?.length !== 0 ? <div className="w-full py-2 gap-2 flex flex-col ">
                            <h1 className="text-lg font-semibold"> Top Artist in your Style</h1>

                            <div className="flex items-center p-2 w-full [&::-webkit-scrollbar]:hidden overflow-x-auto justify-start gap-2">
                                {ArtistInStyle}
                            </div>
                        </div> : ""}

                        {ArtistinBudget?.length !== 0 ? <div className="w-full py-2 gap-2 flex flex-col ">
                            <h1 className="text-lg font-semibold"> Top Best Artist According your Budget</h1>

                            <div className="flex items-center p-2 w-full [&::-webkit-scrollbar]:hidden overflow-x-auto justify-start gap-2">
                                {ArtistinBudget}
                            </div>
                        </div> : ""}

                        {ArtistAcPageSize?.length !== 0 ? <div className="w-full py-2 gap-2 flex flex-col ">
                            <h1 className="text-lg font-semibold"> Top Best Artist According Page Size</h1>

                            <div className="flex items-center p-2 w-full [&::-webkit-scrollbar]:hidden overflow-x-auto justify-start gap-2">
                                {ArtistAcPageSize}
                            </div>
                        </div> : ""}

                        {ArtistAcPageSize?.length !== 0 ? <div className="w-full py-2 gap-2 flex flex-col ">
                            <h1 className="text-lg font-semibold"> Top Artist Deliver artwork within your prefer days</h1>

                            <div className="flex items-center p-2 w-full [&::-webkit-scrollbar]:hidden overflow-x-auto justify-start gap-2">
                                {ArtistAcPageSize}
                            </div>
                        </div> : ""}
                    </div>
                </div >
                {SeeProfile ? <div className="w-full fixed top-0 z-1000 md:w-full md:left-[0%] lg:static left-0 lg:w-1/2 p-5 h-screen flex items-center justify-center">
                    <div className=" h-full relative w-full transform transition-all duration-150 ease-in-out border-2 border-[rgb(221,221,221)] shadow-[0px_0px_10px_#ddd] overflow-hidden rounded-4xl">
                        <ShowProfile name={ShowProfileData.name} username={ShowProfileData.username} setProfileshow={setProfile} isSuggest={isSuggest} />
                    </div>
                </div> : ""}
            </div>
        </>
    )
}

export default SuggestArtist
