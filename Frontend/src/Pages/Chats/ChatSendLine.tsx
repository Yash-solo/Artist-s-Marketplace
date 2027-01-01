import { nanoid } from "nanoid";
import { useState, useRef, useEffect } from "react";
import { SlOptionsVertical } from "react-icons/sl";
import PreviewChatImage from "./PreviewChatImage";
interface filePreviewAndSend {
    name: string,
    URL: string,
}
interface DeleteChat {
    senderId: string,
    _id?: string,
    receiver: string,
    message?: string,
}
interface propsData {
    setDeleteChat: (val: DeleteChat) => void,
    images?: filePreviewAndSend[],
    message?: string,
    receiverId?: string,
    senderName?: string,
    id?: string,
    isOffer?: boolean,
    senderAvatar?: string,
    createdAt?: string,
    senderId?: string,
    setSeeMessage?: (val: boolean) => void,
}
const ChatSendLine = (props: propsData) => {
    const SeeMeRef = useRef<HTMLDivElement | null>(null);
    const [OtherOptions, setOtherOption] = useState<boolean>(false);
    const [showOption, setShowOption] = useState<boolean>(false);
    const [deleted, setDeleted] = useState<boolean>(false);
    const [ispreview, setpreview] = useState<boolean>(false);

    useEffect(() => {
        const scrollFn = () => {
            if (SeeMeRef.current) {
                SeeMeRef.current.scrollIntoView({ behavior: "smooth" });
            }
        }
        scrollFn();
    }, [])

    const handlePointerOver = () => {
        setOtherOption(true)
    }
    const handlePointerOut = () => {
        setOtherOption(false);
    }

    //function to show image
    const handleImagePreview = () => {
        setpreview(true);
    }

    const renderSendedImages = props.images?.map((imageData) => {
        return (
            <>
                {ispreview ? <PreviewChatImage setPreview={setpreview} imageName={imageData.name} imageURL={imageData.URL} /> : ""}
                <div key={nanoid()} className="h-30 w-30 rounded-2xl">
                    <img onClick={handleImagePreview} className="h-full object-cover w-full rounded-2xl" src={imageData.URL} alt="" />
                </div>
            </>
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
            if (data.success && props.senderId && props.receiverId) {
                const isTrue = true;

                if (props.id) {
                    props.setDeleteChat({
                        senderId: props.senderId,
                        _id: props.id,
                        receiver: props.receiverId,
                        message: props.message,
                    });
                } else {
                    props.setDeleteChat({
                        senderId: props.senderId,
                        receiver: props.receiverId,
                        message: props.message,
                    });
                }
                setDeleted(isTrue);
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
            <div ref={SeeMeRef} onPointerOver={handlePointerOver}
                onPointerOut={handlePointerOut} className={`relative w-full ${deleted ? "hidden" : "flex"}  items-end justify-end flex gap-2`}>
                {showOption ? seeOptions : ""}
                <SlOptionsVertical onClick={showOptionsdifferent} className={`transform transition-all duration-100 flex ease-in-out ${OtherOptions ? "h-6 w-6  p-1" : "h-0 w-0 p-0"} text-[#414141] rounded-[50%] hover:bg-[#ddd] cursor-pointer  mt-2 `} />
                <div className={`relative min-w-70 max-w-80 lg:max-w-110 flex p-2 rounded-3xl shadow-[3px_3px_5px_rgba(0,0,0,0.5)] ${props.isOffer ? "bg-[linear-gradient(45deg,#bb1900,#fd6f01,#ffb000)]" : "bg-[#b74f09]"}  z-10 flex-col`}>
                    {props.isOffer ? <h1 className="text-lg text-white font-semibold p-1 font-[cursive]">Offer</h1> : ""}
                    <div className={` grid-cols-1 bg-[rgba(0,0,0,0.3)] overflow-hidden gap-1 rounded-2xl md:grid-cols-2 lg:grid-cols-2 ${props.images?.length === 0 ? "hidden" : "grid"}`}>
                        {renderSendedImages}
                    </div>
                    <p className={`${props.isOffer ? " font-[cursive]" : ""} p-1 text-white text-md`}>{props.message}</p>
                    <p className="w-full text-end text-[9px] text-white py-1 px-1">{props.createdAt}</p>
                    <div className={`w-9 h-3 ${props.isOffer ? "bg-[#fd6f01]" : "bg-[#b74f09]"} absolute bottom-0 -right-2 [clip-path:polygon(50%_0%,0%_100%,100%_100%)] -z-5`}></div>
                </div>
                <div className="h-5 shrink-0 w-5 lg:h-6 lg:w-6 overflow-hidden rounded-[50%]">
                    <img className="h-full w-full object-fit" src={props.senderAvatar} />
                </div>
            </div >
        </>
    )
}

export default ChatSendLine
