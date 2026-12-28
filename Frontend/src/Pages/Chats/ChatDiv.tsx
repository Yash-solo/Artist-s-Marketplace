
interface propsData {
    username: string,
    handleClickONChat: (id: string) => void,
    name: string,
    id: string,
    avatar: string,
    setChatting: (val: boolean) => void,
}
const ChatDiv = (props: propsData) => {


    const handleChatClick = () => {
        props.setChatting(true);
        props.handleClickONChat(props.id)
    }

    return (
        <>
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
