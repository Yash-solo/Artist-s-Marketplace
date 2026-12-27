import { useEffect, useState } from "react"
import ChatDiv from "./ChatDiv"
import { nanoid } from "nanoid"
interface chatUserData {
    _id: string,
    name: string,
    username: string,
    avatar: string,
}
const ChatSection = () => {
    const [chatUsers, setChatUsers] = useState<chatUserData[] | null>();
    useEffect(() => {
        async function getChats() {
            const response = await fetch("http://localhost:3000/GetChatDATA", {
                method: "GET",
                credentials: "include",
            })
            if (response.ok) {
                const data = await response.json();
                const ChatUsers = data.ChatUsers;
                console.log(ChatUsers);
                setChatUsers(ChatUsers);
            }
        }
        getChats();
    }, []);

    const renderChatUsers = chatUsers?.map((user) => {
        return <ChatDiv key={nanoid()} id={user._id} username={user.username} name={user.name} avatar={user.avatar} />
    })

    return (
        <>
            <div className="flex p-3 px-5">
                <h1 className="text-3xl font-semibold text-amber-700">Chats</h1>
            </div>
            <div className="p-2 px-5">
                <input type="search" name="search" id="search" className="p-2 w-full rounded-2xl px-2 bg-gray-100" placeholder="Search any person" />
            </div>
            <div className="flex h-200 flex-col [&::-webkit-scrollbar]:hidden overflow-y-auto">
                {renderChatUsers}
            </div>

        </>
    )
}

export default ChatSection
