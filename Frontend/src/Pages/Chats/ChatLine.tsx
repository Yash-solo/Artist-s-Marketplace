import { nanoid } from "nanoid";
import { useEffect, useRef } from "react"
interface propsData {
    images?: filePreviewAndSend[],
    message: string,
    isOffer?: boolean,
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

            <div key={nanoid()} className="h-30 w-30 rounded-2xl">
                <img className="h-full object-cover w-full rounded-2xl" src={imageData.URL} alt="" />
            </div>

        )
    })
    return (
        <>
            <div ref={SeeMeRef} className={`relative w-full ${props.isOffer ? "flex-col" : "flex-row"} flex gap-1`}>
                <div className={`p-1 ${props.isOffer ? "bg-[linear-gradient(45deg,#bb1900,#fd6f01,#ffb000)]" : "bg-[#ddd]"} rounded-[0px_20px_20px_20px] `}>
                    {props.isOffer ? <h1 className="text-lg text-white font-semibold p-1 font-[cursive]">Offer</h1> : ""}
                    <div className={`${props.images?.length === 0 ? "hidden" : "grid"} ${props.isOffer ? "lg:grid-cols-1 w-36" : "lg:grid-cols-3"} ${(props.images?.length !== undefined && props.images?.length <= 3 && props.isOffer !== true) ? "lg:grid-cols-3" : ""}  p-3  rounded-2xl bg-[rgba(0,0,0,0.4)] `}>
                        {renderSendedImages}
                    </div>
                    <div className="p-1 px-2 max-w-90 lg:max-w-120 rounded-[0px_10px_10px_10px] ">
                        <p className={`${props.isOffer ? "text-white font-[cursive]" : "text-black"} text-lg`}>{props.message}</p>
                    </div>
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
