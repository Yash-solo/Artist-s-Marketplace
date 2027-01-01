import { nanoid } from "nanoid";
import { useEffect, useRef, useState } from "react"
import PreviewChatImage from "./PreviewChatImage";
interface propsData {
    images?: filePreviewAndSend[],
    message?: string,
    isOffer?: boolean,
    senderName?: string,
    createdAt?: string,
    nextuserAvatar?: string,
}
interface filePreviewAndSend {
    name: string,
    URL: string,
}
const ChatLine = (props: propsData) => {
    const SeeMeRef = useRef<HTMLDivElement | null>(null);
    const [ispreview, setpreview] = useState<boolean>(false);

    useEffect(() => {
        const scrollFn = () => {
            if (SeeMeRef.current) {
                SeeMeRef.current.scrollIntoView({ behavior: "smooth" });
            }
        }
        scrollFn();
    }, [])

    //function to show image
    const handleImagePreview = () => {
        setpreview(true);
    }

    const renderSendedImages = props.images?.map((imageData) => {
        return (
            <>
                {ispreview ? <PreviewChatImage setPreview={setpreview} imageName={imageData.name} imageURL={imageData.URL} /> : ""}
                <div key={nanoid()} className=" overflow-hidden ">
                    <img onClick={handleImagePreview} className="Object-fit h-60 w-full" src={imageData.URL} alt={imageData.name} />
                </div>
            </>
        )
    })
    return (
        <>
            <div ref={SeeMeRef} className={`relative w-full  items-end flex gap-2`}>
                <div className="h-5 shink-0 w-5 lg:h-6 lg:w-6 overflow-hidden rounded-[50%]">
                    <img className="h-full shrink-0 w-full object-fit" src={props.nextuserAvatar} />
                </div>
                <div className={`relative min-w-70 max-w-80 lg:max-w-110 flex p-2 rounded-3xl shadow-[3px_3px_3px_rgba(0,0,0,0.5)] ${props.isOffer ? "bg-[linear-gradient(45deg,#bb1900,#fd6f01,#ffb000)]" : "bg-[#cccccc]"}  flex-col`}>
                    {props.isOffer ? <h1 className="text-lg text-white font-semibold p-1 font-[cursive]">Offer</h1> : ""}
                    <h1 className={`${props.isOffer ? "text-white" : "text-black"} text-sm w-full`}>{props.senderName}</h1>
                    <div className={` grid-cols-1 m-2 bg-[rgba(0,0,0,0.3)] overflow-hidden gap-1 rounded-2xl md:grid-cols-2 lg:grid-cols-2 ${props.images?.length === 0 ? "hidden" : "grid"}`}>
                        {renderSendedImages}
                    </div>
                    <p className={`${props.isOffer ? "text-white font-[cursive]" : "text-black"} p-1 text-md`}>{props.message}</p>
                    <p className="w-full text-end text-[9px] py-1 px-1">{props.createdAt}</p>
                    <div className={`w-9 h-3 ${props.isOffer ? "bg-[#bb1900]" : "bg-[#cccccc]"}  absolute bottom-0 -left-2 [clip-path:polygon(50%_0%,0%_100%,100%_100%)]`}></div>
                </div>
            </div >
            {props.isOffer ? < div className="flex px-10 gap-2">
                <button onClick={() => {
                    alert("Offer Rejected");
                }} className="p-2 text-red-700 rounded-2xl font-semibold cursor-pointer px-4 text-lg bg-[#cdcdcd]">Reject</button>
                <button onClick={() => {
                    alert("Offer accepted");
                }} className="p-2 text-white rounded-2xl font-semibold cursor-pointer px-4 text-lg bg-[#ba5d00]">Accept</button>
            </div> : ""}

        </>
    )
}

export default ChatLine
