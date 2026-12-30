import { nanoid } from "nanoid";
import { useState, useRef, useEffect } from "react";
import { SlOptionsVertical } from "react-icons/sl";
interface filePreviewAndSend {
    name: string,
    URL: string,
}
interface propsData {
    images?: filePreviewAndSend[],
    message: string,
    receiverId?: string,
    isOffer?: boolean,
    senderId?: string,
    setSeeMessage?: (val: boolean) => void,
}
const ChatSendLine = (props: propsData) => {
    const SeeMeRef = useRef<HTMLDivElement | null>(null);
    const [OtherOptions, setOtherOption] = useState<boolean>(false);
    const [showOption, setShowOption] = useState<boolean>(false);
    const [deleted, setDeleted] = useState<boolean>(false);

    useEffect(() => {
        if (SeeMeRef.current) {
            SeeMeRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [])

    const handlePointerOver = () => {
        setOtherOption(true)
    }
    const handlePointerOut = () => {
        setOtherOption(false);
    }

    const renderSendedImages = props.images?.map((imageData) => {
        return (
            <div key={nanoid()} className="h-30 w-30 rounded-2xl">
                <img className="h-full object-cover w-full rounded-2xl" src={imageData.URL} alt="" />
            </div>
        )
    })
    //delete task from database .
    const handleDelete = async () => {
        const response = await fetch("http://localhost:3000/UnsendChat", {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({
                message: props.message,
                senderId: props.senderId,
                receiverId: props.receiverId
            })
        })
        if (response.ok) {
            const data = await response.json();
            if (data.success) {
                const isTrue = true;
                setDeleted(isTrue);
                setShowOption(false);
                if (props.setSeeMessage) {
                    props.setSeeMessage(false);
                }
            }
        }
    }
    const showOptionsdifferent = () => {
        setShowOption(!showOption);
    }
    const seeOptions = (
        <>
            <div className="absolute bg-white flex flex-col gap-1 rounded-2xl top-0 right-[10%] z-1000 p-3 border border-[#ddd]">
                <button onClick={handleDelete} className="cursor-pointer p-1 rounded-[5px] hover:bg-[#ddd]">Delete Card</button>
                <button className="cursor-pointer p-1 rounded-[5px] hover:bg-[#ddd]">Change Color</button>
                <button className="cursor-pointer p-1 rounded-[5px] hover:bg-[#ddd]">Edit card</button>
            </div>
        </>
    )
    return (
        <>
            <div onPointerOver={handlePointerOver}
                onPointerOut={handlePointerOut} ref={SeeMeRef} className={`relative w-full ${deleted ? "hidden" : "flex"} justify-end gap-1`}>
                {showOption ? seeOptions : ""}
                <SlOptionsVertical onClick={showOptionsdifferent} className={`transform transition-all duration-100 flex ease-in-out ${OtherOptions ? "h-6 w-6  p-1" : "h-0 w-0 p-0"} text-[#414141] rounded-[50%] hover:bg-[#ddd] cursor-pointer  mt-2 `} />
                <div className="p-1 bg-amber-700 rounded-[20px_0px_20px_20px]">
                    <div className={`${props.images?.length === 0 ? "hidden" : "grid"} grid-cols-2 gap-2 p-1 lg:grid-cols-4`}>
                        {renderSendedImages}
                    </div>
                    <div
                        className="p-1 px-2 flex text-white max-w-90 rounded-[0px_10px_10px_10px]">
                        <p className="text-lg">{props.message}</p>
                    </div>
                </div>
            </div>

        </>
    )
}

export default ChatSendLine
