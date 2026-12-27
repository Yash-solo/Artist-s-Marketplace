interface propsData {
    message: string,
}
const ChatLine = (props: propsData) => {
    return (
        <>
            <div className="w-full flex gap-1">
                <div className="p-1 px-2 max-w-90 rounded-[0px_10px_10px_10px] bg-[#ddd] ">
                    <p className="text-lg">{props.message}</p>
                </div>
                <p className="text-sm"></p>
            </div>

        </>
    )
}

export default ChatLine
