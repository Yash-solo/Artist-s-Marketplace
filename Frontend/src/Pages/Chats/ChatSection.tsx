import ChatDiv from "./ChatDiv"
import { socket } from "../../Services/socket.ts"
import { useEffect, useState } from "react";

const ChatSection = () => {
    const [isConnected, setConnected] = useState(socket.connected);

    //checks the connection
    useEffect(() => {
        function checkConnection() {
            socket.on("connect", () => {
                setConnected(true);
                console.log("First connect the socket");
            })
        }
        checkConnection();
    }, [])

    //check connection and send message & recieve it from the server. 
    useEffect(() => {
        function checkConnection() {
            if (isConnected) {
                console.log("Socket is connected");
                socket.emit("/GetMessage", "Hello we are on frontend");
                socket.on("/SendMessage", (msg) => {
                    console.log("Got message from socket server:- ", msg);
                })
            } else {
                console.log("Socket is not connected");
            }
        }
        checkConnection();
    }, [isConnected])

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
            </div>

        </>
    )
}

export default ChatSection
