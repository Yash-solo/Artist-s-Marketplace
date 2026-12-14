import { useState } from "react";
import ShowDifferArt from "./ShowDifferArt";
interface propsData {
    SearchArtName: string,
}
const ShowOption = (props: propsData) => {
    const [showArt, setShowArt] = useState<boolean>(false);
    const handleSearchClick = () => {
        setShowArt(!showArt);
    }

    return (
        <>
            <label onClick={handleSearchClick} className="flex border-b border-b-[#ddd] p-1 items-center justify-between" htmlFor="openSearch">
                <span className="cursor-pointer w-full">{props.SearchArtName}</span>
            </label>
            {showArt ? <ShowDifferArt setShowArt={setShowArt} artname={props.SearchArtName} /> : ""}
        </>
    )
}

export default ShowOption
