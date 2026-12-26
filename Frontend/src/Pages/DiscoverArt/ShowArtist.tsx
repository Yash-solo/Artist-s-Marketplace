import { useState } from "react"
import ShowProfile from "../../layout/ShowProfile.tsx"

interface propsData {
    name: string,
    userId: string,
    username: string,
    avatar: string
}
const ShowArtist = (props: propsData) => {
    const [isProfileShow, setProfileshow] = useState<boolean>(false);

    const handleSearchClick = () => {
        setProfileshow(!isProfileShow);
    }


    return (
        <>
            <label onClick={handleSearchClick} className="flex border-b border-b-[#ddd] p-1 items-center" htmlFor="openSearch">
                <span className="cursor-pointer ">
                    <img className="h-10 w-10 rounded-[50%]" src={props.avatar} alt="user" />
                </span>
                <div className="flex flex-col px-3">
                    <h1>{props.name}</h1>
                    <h3 className="text-[12px] text-gray-700">{props.username}</h3>
                </div>

            </label>

            {isProfileShow ? <ShowProfile userId={props.userId} setProfileshow={setProfileshow} name={props.name} username={props.username} /> : ""}
        </>
    )
}

export default ShowArtist
