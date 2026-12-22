import { useSearchParams } from "react-router-dom"
import { useEffect, useState } from "react";
import SuggestCard from "../../features/SuggestArtistCard/SuggestCard.tsx";

const SuggestArtist = () => {
    const [suggestAritstParams] = useSearchParams();
    const [StateData, setStateData] = useState<object>({});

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

    return (
        <div className="p-2 h-screen overflow-y-auto w-full">
            <SuggestCard />
        </div>
    )
}

export default SuggestArtist
