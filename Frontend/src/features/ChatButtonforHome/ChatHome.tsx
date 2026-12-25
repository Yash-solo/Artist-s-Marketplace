import { IoIosSend } from "react-icons/io";

const ChatHome = () => {
    return (
        <div title="Messages" className="fixed p-2 cursor-pointer flex items-center gap-2 bottom-10 right-10 border border-[#c9c9c9] rounded-3xl bg-white hover:bg-[#efefef]">
            <IoIosSend className="h-7 w-7" />
        </div>
    )
}

export default ChatHome
