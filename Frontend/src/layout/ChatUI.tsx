import { RiCompassDiscoverFill } from "react-icons/ri";
import { useEffect, useRef, useState } from "react";
import { socket } from "../Services/socket.ts";
import { FaAngleLeft } from "react-icons/fa";
import ChatSendLine from "../Pages/Chats/ChatSendLine.tsx"
import ChatLine from "../Pages/Chats/ChatLine.tsx";
import { nanoid } from "nanoid";
import { BiImageAdd } from "react-icons/bi";
import { RxCross2 } from "react-icons/rx";

interface PreviousChat {
    _id: string,
    receiver: string,
    Sender: string,
    cratedAt: string,
    message: string,
}
interface MainMessagingData {
    who: "ME" | "Else",
    message: string,
    senderId?: string,
    receiverId?: string,
}
interface propsData {
    nextPerson: string,
    name: string,
    isForHome?: boolean,
    setSeeMessage?: (val: boolean) => void,
    username: string,
    avatar: string,
}
const ChatUI = (props: propsData) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [message, setmessage] = useState<string | null>();
    const ImageInputRef = useRef<HTMLInputElement>(null);
    const [showImagePreview, setImagePreview] = useState<string[] | null>();

    const [gotMessage, setMessage] = useState<MainMessagingData[] | null>();
    const [previousChat, setPreviousChat] = useState<PreviousChat[] | null>();

    const handleMessageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newMessage = e.target.value;
        setmessage(newMessage);//set new message
    }
    const [sender, setSender] = useState<string | null>();

    const handleAddImageClick = () => {
        if (ImageInputRef.current) {
            ImageInputRef.current.click();
        }
    }
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const currentPreview = URL.createObjectURL(file);
            setImagePreview((prev) => {
                if (prev) {
                    return [...prev, currentPreview]
                } else {
                    return [currentPreview]
                }
            });
        }
    }

    const renderImagePreview = showImagePreview?.map((imageUrl: string) => {
        return (
            <>
                <div className="relative shrink-0 h-30 w-30 rounded-2xl">
                    <RxCross2 onClick={() => {
                        const newPreview = showImagePreview.filter((ImageUrl) => {
                            return ImageUrl !== imageUrl
                        })
                        setImagePreview(newPreview);
                    }} title="Remove" className="absolute cursor-pointer rounded-[50%] text-white bg-[rgba(0,0,0,0.5)]  top-0 right-0" />
                    <img className="h-full rounded-2xl w-full object-cover" src={imageUrl} />
                </div>
            </>
        )
    })
    //get previous chats 
    useEffect(() => {
        async function getPreviousChat() {
            const response = await fetch("http://localhost:3000/GetPreviousChat", {
                method: "POST",
                credentials: "include",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify([props.nextPerson]),
            })
            if (response.ok) {
                const data = await response.json();
                if (data.success) {
                    setPreviousChat(data.Previouschat)

                }
            }
        }
        getPreviousChat();
    }, [props.nextPerson])

    //get sender responses
    useEffect(() => {
        async function getsenderId() {
            const response = await fetch("http://localhost:3000/GetSender", {
                method: "GET",
                credentials: "include"
            })
            if (response.ok) {
                const data = await response.json();
                if (data.success) {
                    setSender(data.sender);
                }
            }
        }
        getsenderId();
    }, [])

    const handleSendMessage = async () => {

        if (message) {
            if (gotMessage) {
                setMessage([...gotMessage, { who: "ME", message: message }]);
            } else {
                setMessage([{ who: "ME", message: message }])
            }
        }

        socket.emit("/chatMessage", [{
            receiver: props.nextPerson,
            sender: sender,
            message: message
        }])

        if (inputRef.current) {
            inputRef.current.value = ""
        }
    }

    useEffect(() => {
        function setMesage() {
            //after get message from socket set gotmessage 
            socket.on("/chatMessage", (msg) => {
                //only render if the message came from another person
                if (msg.senderId === props.nextPerson) {
                    if (gotMessage) {
                        setMessage([...gotMessage, { who: "Else", senderId: msg.senderId, receiverId: msg.receiverId, message: msg.message }]);
                    } else {
                        setMessage([{ who: "Else", senderId: msg.senderId, receiverId: msg.receiverId, message: msg.message }])
                    }
                }
            })
            //first register the person so we can identify the person is online
            socket.emit("/register", sender);
        }
        setMesage();

    }, [sender, gotMessage, props.nextPerson])


    const renderMessage = gotMessage?.map((messageData) => {
        if (messageData.who === "Else") {
            return <ChatLine key={nanoid()} message={messageData.message} />
        }
        if (messageData.who === "ME") {
            return <ChatSendLine setSeeMessage={props.setSeeMessage} key={nanoid()} receiverId={messageData.receiverId} senderId={messageData.senderId} message={messageData.message} />
        }
    })

    const renderPreviousChat = previousChat?.map((messageData) => {
        if (messageData.Sender === props.nextPerson && messageData.receiver === sender) {
            return <ChatLine key={nanoid()} message={messageData.message} />
        }
        if (messageData.receiver === props.nextPerson && messageData.Sender === sender) {
            return <ChatSendLine setSeeMessage={props.setSeeMessage} key={nanoid()} receiverId={messageData.receiver} senderId={messageData.Sender} message={messageData.message} />
        }
    })

    return (
        <>
            <div className="w-full h-full flex flex-col">
                <div className={`w-full ${props.isForHome ? "border rounded-[20px_20px_0px_0px] border-[#ddd]" : "border-b border-b-[#ddd]"} p-2 flex gap-2 items-center`}>
                    <FaAngleLeft onClick={() => {
                        if (props.setSeeMessage) {
                            props.setSeeMessage(false);
                        }
                    }} className="h-5 cursor-pointer w-5" />
                    <div className="h-9 w-9 rounded-[50%]">
                        <img className="h-full w-full rounded-[50%]" src={props.avatar} alt="" />
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-[15px] font-semibold">{props.name}</h1>
                        <h1 className="text-[12px]">{props.name}</h1>
                    </div>
                </div>
                <div className={`h-full overflow-y-auto [&::-webkit-scrollbar]:hidden max-h-screen w-full`}>
                    <div className="p-2 flex flex-col gap-4">
                        {renderPreviousChat}
                        {gotMessage ? renderMessage : ""}
                    </div>
                </div>
                <div className={`${showImagePreview?.length !== 0 ? "flex gap-5 overflow-x-auto items-center h-50 px-5 py-2" : "hidden"} bg-white [&::-webkit-scrollbar]:hidden border-t   border-t-[#ddd]`}>

                    {renderImagePreview?.reverse()}
                </div>
                <div className={`flex gap-1 p-2 w-full ${props.isForHome ? "rounded-[0px_0px_20px_20px] border border-[#ddd]" : "border-t border-t-[#ddd]"} items-center`}>
                    <div className=" h-9 w-full flex items-center ">
                        <input ref={inputRef} onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleSendMessage();
                            }
                        }} onChange={handleMessageInput} type="text" className="h-7 focus:outline-0 px-2 w-full rounded-2xl" placeholder="Message..." />
                    </div>

                    <div className="flex gap-1">
                        <input ref={ImageInputRef} onChange={handleImageChange} className="hidden" type="file" accept="image/png, image/jpg, image/jpeg" name="image" id="Image" />
                        <BiImageAdd onClick={handleAddImageClick} title="Send image" className="cursor-pointer text-[#363636] h-9 w-9" />
                        <button className="bg-[#ffffff] flex rounded-2xl items-center p-1 px-2 lg:border lg:border-[#ddd]">
                            <RiCompassDiscoverFill onClick={handleSendMessage} title="Send" className="cursor-pointer text-[#c86100] lg:h-7 h-9 w-9 lg:w-7" />
                            <span className="text-[#222222] hidden lg:flex text-lg font-semibold ">Send</span>
                        </button>
                    </div>
                </div>
            </div >
        </>
    )
}

export default ChatUI
