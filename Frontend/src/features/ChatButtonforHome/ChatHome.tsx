import { IoIosSend } from "react-icons/io";
import { useState } from "react";
import { IoChevronBack } from "react-icons/io5";
import ChatSection from "../../Pages/Chats/ChatSection";
const ChatHome = () => {
    const [isShowMessage, setShowMessages] = useState<boolean>(false);
    const showMessageDIv = (
        <>
            <div onClick={() => {
                setShowMessages(!isShowMessage);
            }} title="Messages" className="fixed p-2 md:hidden cursor-pointer hidden lg:flex items-center gap-2 bottom-10 right-10 border border-[#c9c9c9] rounded-3xl bg-white hover:bg-[#efefef]">
                <IoIosSend className="h-7 w-7" />
            </div>
        </>
    )
    const chatSection = (
        <>
            <div className="p-3 hidden lg:flex h-143 md:hidden shadow-[0px_0px_5px_#ddd] rounded-3xl z-1000 bg-white fixed bottom-10 right-10 w-100 border border-[#ddd] flex-col ">
                <IoChevronBack onClick={() => {
                    setShowMessages(!isShowMessage);
                }} className="h-10 w-10 cursor-pointer" />
                <ChatSection />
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
