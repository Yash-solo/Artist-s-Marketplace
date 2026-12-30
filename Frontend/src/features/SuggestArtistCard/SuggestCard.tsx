
import { Badge } from "flowbite-react"
import { CiGift } from "react-icons/ci";
import { useSearchParams } from "react-router-dom";
import { useState } from "react";
interface propsData {
    Name?: string,
    avatar?: string,
    username: string,
    refFile: File,
    setShowProfile: (val: boolean) => void,
    setProfileData: (val: setProfileData) => void,
}
interface setProfileData {
    name: string,
    username: string,
}
const SuggestCard = (props: propsData) => {
    const [searchParams] = useSearchParams();
    const [isURL, setURL] = useState<string | null>();

    const handlecardClick = () => {
        props.setShowProfile(true);
        if (props.Name) {
            props.setProfileData({ name: props.Name, username: props.username });
        }
    }
    const handleSendOfferBtn = async () => {
        const message = "we wants to make artwork from you here is the reference";
        searchParams.set("name", props.Name ? props.Name : "");
        searchParams.set("username", props.username);

        const response1 = await fetch("http://localhost:3000/userVerify", {
            method: "POST",
            credentials: "include"
        })
        if (response1.ok) {
            const data = await response1.json();

            const formdata = new FormData();
            formdata.append("file", props.refFile);
            formdata.append("upload_preset", "Artwork_Preset");

            await fetch(`https://api.cloudinary.com/v1_1/${data.data.cloudinary_name}/image/upload`, {
                method: "POST",
                body: formdata
            }).then((response) => response.json()).then((data) => {
                const newURL = data.url;
                setURL(newURL);
            });

            if (isURL) {
                const response = await fetch("http://localhost:3000/sendOffer", {
                    method: "POST",
                    headers: { "Content-type": "application/json" },
                    credentials: "include",
                    body: JSON.stringify({
                        nextPersonName: props.Name,
                        nextPersonUsername: props.username,
                        message: message,
                        refImage: isURL,
                    })
                })
                if (response.ok) {
                    const data = await response.json();
                    if (data.success) {
                        alert(data.message);
                    } else {
                        console.log("Offer cancelled");
                    }
                }
            }
        }
    }
    return (
        <>
            <div className=" h-55 relative transform transition-all hover:shadow-[0px_0px_15px_#9C91D9] duration-150 ease-in-out shrink-0 hover:scale-102 rounded-2xl flex flex-col items-end justify-end w-35 md:w-65 md:rounded-4xl p-2 bg-[linear-gradient(to_bottom,#ff6a6a,#ff8a62,#ffa961,#ffc86b,#ffe57f)] border border-[#cecece]">
                <div onClick={handlecardClick} className="cursor-pointer rounded-[50%] p-1 absolute overflow-hidden md:top-[20%] top-[13%] md:left-[10%] left-[20%] h-20 w-20 bg-white">
                    <img className="h-full w-full rounded-[50%] object-fit" src={props.avatar} alt="" />
                </div>
                <div className="h-auto w-full  p-1 py-3 md:p-2 rounded-2xl bg-white">
                    <h1 onClick={handlecardClick} className="cursor-pointer text-lg font-semibold mb-1 md:w-full md:text-xl md:text-end md:pr-5">{props.Name}</h1>
                    <span><Badge className="px-2 rounded-2xl  text-[12px] md:px-1 md:w-1/2" color="pink">Pencil sketch</Badge></span>
                    <button onClick={handleSendOfferBtn} className="text-sm hover:scale-102 transform transition-all duration-150 flex md:text-lg items-center  border-0 bg-[#161616] mt-3 cursor-pointer p-1.5 px-2  md:rounded-3xl rounded-lg text-white">
                        <CiGift className="mr-1 h-5 w-5 " />
                        Send Offer
                    </button>
                </div>
            </div>
        </>
    )
}

export default SuggestCard
