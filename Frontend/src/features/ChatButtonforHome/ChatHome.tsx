import { IoIosSend } from "react-icons/io";
import { useState } from "react";
import { IoChevronBack } from "react-icons/io5";
import Chat from "../../Pages/Chats/Chat.tsx";

const ChatHome = () => {
    const [isShowMessage, setShowMessages] = useState<boolean>(false);
    const [pos, setpos] = useState({ x: 0, y: 0 });
    const [isDragging, setDragging] = useState<boolean>(false);
    const [offset, setoffset] = useState({ x: 0, y: 0 });
    const showMessageDIv = (
        <>
            <div onClick={() => {
                setShowMessages(!isShowMessage);
            }} title="Messages" className="fixed p-2 md:hidden cursor-pointer hidden lg:flex items-center gap-2 bottom-10 right-10 border border-[#c9c9c9] rounded-3xl bg-white hover:bg-[#efefef]">
                <IoIosSend className="h-7 w-7" />
            </div>
        </>
    )

    //run if user just clicked on div
    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        setDragging(true);

        e.currentTarget.setPointerCapture(e.pointerId);

        setoffset({
            x: e.clientX - pos.x,
            y: e.clientY - pos.y,
        })
    }
    const handlePointerUp = () => {
        setDragging(false);
    }
    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!isDragging) return
        setpos({
            x: e.clientX - offset.x,
            y: e.clientY - offset.y,
        })
    }
    const chatSection = (
        <>
            <div
                style={{
                    transform: `translate(${pos.x}px,${pos.y}px)`,
                    touchAction: "none",
                }}
                className={`p-3 hidden lg:flex max-h-150 md:hidden shadow-[0px_0px_5px_rgba(0,0,0,0.5)] rounded-3xl z-1000 bg-white fixed bottom-10 right-10 w-100 border border-[#ddd] flex-col `}>
                <div
                    onPointerDown={handlePointerDown}
                    onPointerUp={handlePointerUp}
                    onPointerMove={handlePointerMove}
                    className="h-9 absolute cursor-grab active:cursor-grabbing top-0 left-0 rounded-[20px_20px_0px_0px] w-full text-[#ddd] bg-[#ddd]">.</div>
                <IoChevronBack onClick={() => {
                    setShowMessages(!isShowMessage);
                }} className="h-5 w-5 cursor-pointer absolute" />
                <Chat isForHome={true} />
            </div>
        </>
    )
    return (
        <>
            {isShowMessage ? chatSection : showMessageDIv};
        </>
    )
}

export default ChatHome
