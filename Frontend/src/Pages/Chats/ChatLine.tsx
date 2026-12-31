import { nanoid } from "nanoid";
import { useEffect, useRef } from "react"
interface propsData {
    images?: filePreviewAndSend[],
    message: string,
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

    useEffect(() => {

        if (SeeMeRef.current) {
            SeeMeRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [])

    const renderSendedImages = props.images?.map((imageData) => {
        return (
            <div key={nanoid()} className="w-45 md:w-50 lg:w-50 overflow-hidden max-h-45">
                <img className="Object-contain h-50 w-full" src={imageData.URL} alt={imageData.name} />
            </div>
        )
    })
    return (
        <>
            <div ref={SeeMeRef} className={`relative w-full ${props.isOffer ? "flex-col" : "flex-row"} items-end flex gap-2`}>
                <div className="h-5 w-5 lg:h-6 lg:w-6 overflow-hidden rounded-[50%]">
                    <img className="h-full w-full object-fit" src={props.nextuserAvatar} />
                </div>
                <div className={`relative max-w-80 lg:max-w-110 flex p-2 rounded-3xl shadow-[3px_3px_3px_rgba(0,0,0,0.5)] ${props.isOffer ? "bg-[linear-gradient(45deg,#bb1900,#fd6f01,#ffb000)]" : "bg-[#cccccc]"}  flex-col`}>
                    {props.isOffer ? <h1 className="text-lg text-white font-semibold p-1 font-[cursive]">Offer</h1> : ""}
                    <h1 className="text-sm w-full">{props.senderName}</h1>
                    <div className={` grid-cols-1 bg-[rgba(0,0,0,0.3)] overflow-hidden gap-1 rounded-2xl md:grid-cols-2 lg:grid-cols-2 ${props.images?.length === 0 ? "hidden" : "grid"}`}>
                        {renderSendedImages}
                    </div>
                    <p className={`${props.isOffer ? "text-white font-[cursive]" : "text-black"} p-1 text-md`}>{props.message}</p>
                    <p className="w-full text-end text-[9px] py-1 px-1">{props.createdAt}</p>
                    <div className="w-9 h-3 bg-[#cccccc]  absolute bottom-0 -left-2 [clip-path:polygon(50%_0%,0%_100%,100%_100%)]"></div>
                </div>
                {props.isOffer ? < div className="flex gap-2">
                    <button onClick={() => {
                        alert("Offer Rejected");
                    }} className="p-2 text-red-700 rounded-2xl font-semibold cursor-pointer px-4 text-lg bg-[#cdcdcd]">Reject</button>
                    <button onClick={() => {
                        alert("Offer accepted");
                    }} className="p-2 text-white rounded-2xl font-semibold cursor-pointer px-4 text-lg bg-[#ba5d00]">Accept</button>
                </div> : ""}
            </div >




        </>
    )
}

export default ChatLine
