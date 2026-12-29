import { nanoid } from "nanoid";
import { useEffect, useRef } from "react"
interface propsData {
    images?: filePreviewAndSend[],
    message: string,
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
            <div ref={SeeMeRef} className={`relative w-full flex gap-1`}>
                <div className="p-1 bg-[#ddd] rounded-[0px_20px_20px_20px]">
                    <div className={`${props.images?.length === 0 ? "hidden" : "grid"} grid-cols-3 lg:grid-cols-5`}>
                        {renderSendedImages}
                    </div>
                    <div className="p-1 px-2 max-w-90 rounded-[0px_10px_10px_10px] bg-[#ddd] ">
                        <p className="text-lg">{props.message}</p>
                    </div>
                </div>
            </div>

        </>
    )
}

export default ChatLine
