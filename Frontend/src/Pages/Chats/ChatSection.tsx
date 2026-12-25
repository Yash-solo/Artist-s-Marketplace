import ChatDiv from "./ChatDiv"
const ChatSection = () => {
    return (
        <>
            <div className="flex p-3 px-5">
                <h1 className="text-3xl font-semibold text-amber-700">Chats</h1>
            </div>
            <div className="p-2 px-5">
                <input type="search" name="search" id="search" className="p-2 w-full rounded-2xl px-2 bg-gray-100" placeholder="Search any person" />
            </div>
            <div className="flex h-200 flex-col [&::-webkit-scrollbar]:hidden overflow-y-auto">
                <ChatDiv />
                <ChatDiv />
                <ChatDiv />
                <ChatDiv />
                <ChatDiv />
                <ChatDiv />
                <ChatDiv />
                <ChatDiv />
                <ChatDiv />
                <ChatDiv />
                <ChatDiv />
            </div>

        </>
    )
}

export default ChatSection
