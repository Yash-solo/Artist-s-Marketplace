import ChatDiv from "./ChatDiv"

const Chat = () => {
    return (
        <>
            <div className="w-full   h-screen flex items-center gap-1">
                <div className="h-screen border-r border-r-[#ddd] lg:w-120 w-full overflow-y-auto chatSection flex flex-col">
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
                </div>
                <div className="w-full hidden lg:flex p-5">
                    Here we will show chat
                </div>
            </div>
        </>
    )
}

export default Chat
