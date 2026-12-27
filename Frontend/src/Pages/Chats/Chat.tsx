import ChatSection from "./ChatSection"

const Chat = () => {


    return (
        <>
            <div className="w-full   h-screen flex items-center gap-1">
                <div className="h-screen border-r border-r-[#ddd] lg:w-120 w-full overflow-y-auto chatSection flex flex-col">
                    <ChatSection />
                </div>
                <div className="w-full hidden lg:flex p-5">
                    Here we will show chat
                </div>
            </div>
        </>
    )
}

export default Chat
