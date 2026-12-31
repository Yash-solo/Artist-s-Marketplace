import ChatSection from "./ChatSection"
import { useEffect, useState } from "react"
import ChatUI from "../../layout/ChatUI";
import { nanoid } from "nanoid";

interface propsData {
    isForHome: boolean,
}
interface chatUserData {
    _id: string,
    username: string,
    name: string,
    avatar: string
}

const Chat = (props: propsData) => {
    const [deletedDiv, setDeletedDiv] = useState<string | null>();
    const [isChatting, setChatting] = useState<boolean>(false);
    const [chatUsers, setChatUsers] = useState<chatUserData[] | null>();
    const [whichChat, setWhichChat] = useState<chatUserData[]>()

    //delete chat div from render 
    useEffect(() => {
        const deleteDiv = () => {
            if (!deleteDiv) return

            setChatUsers((prevChatUsers) => {
                return prevChatUsers?.filter((chatUser) => {
                    return chatUser._id !== deletedDiv;
                })
            });
        }
        deleteDiv();
    }, [deletedDiv]);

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
            <div className={`${props.isForHome ? "lg:absolute rounded-3xl" : "lg:static"} fixed top-0 left-0 bg-white z-1000 h-full w-full `}>
                {whichChat ? <ChatUI isForHome={props.isForHome} key={nanoid()} setSeeMessage={setChatting} avatar={whichChat[0].avatar} username={whichChat[0].username} name={whichChat[0].name} nextPerson={whichChat[0]._id} /> : "No Chat"}
            </div>
        </>
    )

    return (
        <>
            <div className={`w-full ${props.isForHome ? "h-auto" : "h-screen"} flex items-center gap-1`}>
                <div className={`h-screen  ${props.isForHome ? "" : "border-r-[#ddd] border-r"} lg:w-120 w-full overflow-y-auto chatSection flex flex-col`}>
                    {chatUsers ? <ChatSection setDeletedDiv={setDeletedDiv} key={nanoid()} handleClickONChat={handleClickOnChat} chatUsers={chatUsers} setChatting={setChatting} /> : ""}
                </div>
                <div className={` ${props.isForHome ? "" : "lg:w-full lg:h-full lg:flex lg:p-5"}`}>
                    {isChatting ? seeChat : <>
                        <div className={`hidden ${props.isForHome ? "lg:hidden" : "lg:flex"}`}>
                            No chats
                        </div>
                    </>}
                </div>
            </div>
        </>
    )
}

export default Chat
