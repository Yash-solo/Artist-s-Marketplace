interface propsData {
    message: string,
}
const ChatSendLine = (props: propsData) => {
    return (
        <>
            <div className="w-full flex justify-end gap-1">
                <div className="p-1 px-2 max-w-90  rounded-[10px_0px_10px_10px] bg-blue-100 ">
                    <p className="text-lg">{props.message}</p>
                </div>
                <p className="text-sm"></p>
            </div>

        </>
    )
}

export default ChatSendLine
