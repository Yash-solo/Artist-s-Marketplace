import { RiCompassDiscoverFill } from "react-icons/ri";
import { useEffect, useRef, useState } from "react";
import { socket } from "../Services/socket.ts";
import { FaAngleLeft } from "react-icons/fa";
import ChatSendLine from "../Pages/Chats/ChatSendLine.tsx"
import ChatLine from "../Pages/Chats/ChatLine.tsx";

interface MainMessagingData {
    who: "ME" | "Else",
    message: string,
}
interface propsData {
    nextPerson: string,
    name: string,
    setSeeMessage?: (val: boolean) => void,
    username: string,
    avatar: string,
}
const ChatUI = (props: propsData) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const [message, setmessage] = useState<string | null>();
    const [gotMessage, setMessage] = useState<MainMessagingData[] | null>();


    const handleMessageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newMessage = e.target.value;
        setmessage(newMessage);//set new message
    }
    const [sender, setSender] = useState<string | null>();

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
    })

    const handleSendMessage = async () => {
        console.log(message);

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
            console.log("Start once");
            //after get message set got message
            socket.on("/chatMessage", (msg) => {
                console.log("The message is :- ", msg.message);

                if (msg.senderId === props.nextPerson) {
                    if (gotMessage) {
                        setMessage([...gotMessage, { who: "Else", message: msg.message }]);
                    } else {
                        setMessage([{ who: "Else", message: msg.message }])
                    }
                } else {
                    console.log(props.nextPerson);
                }
            })
            socket.emit("/register", sender);
        }
        setMesage();

    }, [sender, gotMessage, props.nextPerson])


    const renderMessage = gotMessage?.map((messageData) => {
        if (messageData.who === "Else") {
            return <ChatLine message={messageData.message} />
        }
        if (messageData.who === "ME") {
            return <ChatSendLine message={messageData.message} />
        }
    })


    return (
        <>
            <div className="w-full h-full flex flex-col">
                <div className="w-full border-b border-b-[#ddd] p-2 flex gap-2 items-center">
                    <FaAngleLeft onClick={() => {
                        if (props.setSeeMessage) {
                            props.setSeeMessage(false);
                        }
                    }} className="h-5 w-5" />
                    <div className="h-9 w-9 rounded-[50%]">
                        <img className="h-full w-full rounded-[50%]" src={props.avatar} alt="" />
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-[15px] font-semibold">{props.name}</h1>
                        <h1 className="text-[12px]">{props.name}</h1>
                    </div>
                </div>
                <div className="lg:h-90 h-full overflow-y-auto max-h-screen w-full">
                    {gotMessage ? <div className="p-2 flex flex-col gap-4">{renderMessage}</div> : ""}
                </div>
                <div className="flex gap-1 p-2 border-t border-t-[#ddd] items-center">
                    <div className="w-full h-9 flex items-center ">
                        <input ref={inputRef} onChange={handleMessageInput} type="text" className="h-7 focus:outline-0 px-2 w-auto rounded-2xl" placeholder="Send Message" />
                    </div>
                    <RiCompassDiscoverFill onClick={handleSendMessage} title="Send" className="cursor-pointer h-9 w-9" />
                </div>
            </div >
        </>
    )
}

export default ChatUI
