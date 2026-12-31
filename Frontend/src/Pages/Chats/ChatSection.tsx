
import ChatDiv from "./ChatDiv"
import { nanoid } from "nanoid"
interface propsData {
    chatUsers: chatUserData[],
    setDeletedDiv: (val: string) => void,
    handleClickONChat: (id: string) => void,
    setChatting: (val: boolean) => void
}
interface chatUserData {
    _id: string,
    name: string,
    username: string,
    avatar: string,
}
const ChatSection = (props: propsData) => {

    const renderChatUsers = props.chatUsers?.map((user) => {
        return <ChatDiv setDeletedDiv={props.setDeletedDiv} handleClickONChat={props.handleClickONChat} key={nanoid()} setChatting={props.setChatting} id={user._id} username={user.username} name={user.name} avatar={user.avatar} />
    })

    return (
        <>
            <div className="flex p-3 px-5">
                <h1 className="text-3xl mt-2 z-1000 font-semibold text-amber-700">Chats</h1>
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
