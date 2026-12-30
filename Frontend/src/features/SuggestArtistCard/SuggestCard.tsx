
import { Badge } from "flowbite-react"
import { CiGift } from "react-icons/ci";
import { useState, useRef, useEffect } from "react";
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
    const [isURL, setURL] = useState<string | null>();
    const [isLoad, setLoad] = useState<boolean>(false);
    const offerRef = useRef<HTMLButtonElement>(null);

    const handlecardClick = () => {
        props.setShowProfile(true);
        if (props.Name) {
            props.setProfileData({ name: props.Name, username: props.username });
        }
    }

    useEffect(() => {
        const runWhenDesable = () => {
            if (offerRef.current) {
                if (isLoad) {
                    offerRef.current.disabled = true;
                } else {
                    offerRef.current.disabled = false;
                }
            }
        }
        runWhenDesable();
    }, [isLoad])

    //send offer
    const handleSendOfferBtn = async () => {

        const response1 = await fetch("http://localhost:3000/userVerify", {
            method: "POST",
            credentials: "include"
        })
        if (response1.ok) {
            const data = await response1.json();
            setLoad(true);//set loading state true
            const formdata = new FormData();
            formdata.append("file", props.refFile);
            formdata.append("upload_preset", "Artwork_Preset");

            await fetch(`https://api.cloudinary.com/v1_1/${data.data.cloudinary_name}/image/upload`, {
                method: "POST",
                body: formdata
            }).then(async (response) => await response.json()).then(async (data) => {
                const newURL = data.url;
                setURL(newURL);
                if (newURL) {
                    const response = await fetch("http://localhost:3000/sendOffer", {
                        method: "POST",
                        headers: { "Content-type": "application/json" },
                        credentials: "include",
                        body: JSON.stringify({
                            nextPersonName: props.Name,
                            nextPersonUsername: props.username,
                            refImage: isURL,
                        })
                    })
                    if (response.ok) {
                        const data = await response.json();
                        if (data.success) {
                            alert(data.message);
                            setLoad(false);
                        } else {
                            console.log("Offer cancelled");
                            setLoad(false);
                        }
                    } else {
                        console.log("Something went wrong");
                        setLoad(false);
                    }
                } else {
                    alert("isURL is null sorry");
                    setLoad(false);
                }
            })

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
                    <button ref={offerRef} onClick={handleSendOfferBtn} className="text-sm hover:scale-102 transform transition-all duration-150 flex md:text-lg items-center  border-0 bg-[#161616] mt-3 cursor-pointer p-1.5 px-2  md:rounded-3xl rounded-lg text-white">
                        {!isLoad ? <CiGift className="mr-1 h-5 w-5 " /> :
                            <svg aria-hidden="true" role="status" className="w-4 h-4 me-2 text-white animate-spin" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="#E5E7EB" />
                                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentColor" />
                            </svg>}
                        Send Offer
                    </button>
                </div>
            </div>
        </>
    )
}

export default SuggestCard
