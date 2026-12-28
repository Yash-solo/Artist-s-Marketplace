import ChatSection from "./ChatSection"
import { useEffect, useState } from "react"
import ChatUI from "../../layout/ChatUI";
import { nanoid } from "nanoid";

interface chatUserData {
    _id: string,
    username: string,
    name: string,
    avatar: string
}
const Chat = () => {
    const [isChatting, setChatting] = useState<boolean>(false);
    const [chatUsers, setChatUsers] = useState<chatUserData[] | null>();
    const [whichChat, setWhichChat] = useState<chatUserData[]>()
    useEffect(() => {
        async function getChats() {
            const response = await fetch("http://localhost:3000/GetChatDATA", {
                method: "GET",
                credentials: "include",
            })
            if (response.ok) {
                const data = await response.json();
                const ChatUsers = data.ChatUsers;
                setChatUsers(ChatUsers);
            }
        }
        getChats();
    }, []);

    function handleClickOnChat(id: string) {
        const chatUser = chatUsers?.filter((user) => {
            return user._id === id;
        })
        if (chatUser) {
            setWhichChat(chatUser)
        }
    }

    const seeChat = (
        <>
            <div className="lg:static fixed top-0 left-0 bg-white z-1000 h-full w-full ">
                {whichChat ? <ChatUI key={nanoid()} setSeeMessage={setChatting} avatar={whichChat[0].avatar} username={whichChat[0].username} name={whichChat[0].name} nextPerson={whichChat[0]._id} /> : "No Chat"}
            </div>
        </>
    )

    return (
        <>
            <div className="w-full  h-screen flex items-center gap-1">
                <div className="h-screen border-r border-r-[#ddd] lg:w-120 w-full overflow-y-auto chatSection flex flex-col">
                    {chatUsers ? <ChatSection key={nanoid()} handleClickONChat={handleClickOnChat} chatUsers={chatUsers} setChatting={setChatting} /> : ""}
                </div>
                <div className="lg:w-full lg:h-full lg:flex lg:p-5">
                    {isChatting ? seeChat : <>
                        <div className="hidden lg:flex">
                            No chats
                        </div>
                    </>}
                </div>
            </div>
        </>
    )
}

export default Chat
