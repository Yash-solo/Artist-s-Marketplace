import { useState } from "react"
import ChatUI from "../../layout/ChatUI";
import { nanoid } from "nanoid";
interface propsData {
    username: string,
    name: string,
    id: string,
    avatar: string,
}
const ChatDiv = (props: propsData) => {
    const [isChatting, setChatting] = useState<boolean>(false);

    const handleChatClick = () => {
        setChatting(true);
    }

    const seeChat = (
        <>
            <div className="fixed bg-white z-1000 md:statc h-full w-full top-0 left-0">
                <ChatUI key={nanoid()} setSeeMessage={setChatting} avatar={props.avatar} username={props.username} name={props.name} nextPerson={props.id} />
            </div>
        </>
    )

    return (
        <>
            {isChatting ? seeChat : ""}
            <div onClick={handleChatClick} className="w-full cursor-pointer p-5 hover:bg-gray-100 rounded-xl border-t border-t-[#ddd] px-5 flex gap-3 items-center">
                <img className="h-11 w-11 rounded-[50%]" src={props.avatar} alt={props.username} />
                <div className="flex flex-col gap-1">
                    <h1 className="text-xl ">{props.name}</h1>
                    <p className="text-sm">This is why we have quarelled</p>
                </div>
            </div>
        </>
    )
}

export default ChatDiv
