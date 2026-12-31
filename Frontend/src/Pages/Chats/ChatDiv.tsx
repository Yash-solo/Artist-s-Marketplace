import { TfiMenuAlt } from "react-icons/tfi";
import { useState } from "react";
interface propsData {
    username: string,
    handleClickONChat: (id: string) => void,
    name: string,
    setDeletedDiv: (val: string) => void,
    id: string,
    avatar: string,
    setChatting: (val: boolean) => void,
}
const ChatDiv = (props: propsData) => {
    const [showOption, setShowOption] = useState<boolean>(false);
    const handleChatClick = () => {
        props.setChatting(true);
        props.handleClickONChat(props.id)
    }

    const handleDelete = async () => {
        try {
            const response = await fetch("http://localhost:3000/DeleteChatALL", {
                method: "POST",
                credentials: "include",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify([props.id])
            })
            if (response.ok) {
                const data = await response.json();
                if (data.success) {
                    alert(data.message);
                    props.setDeletedDiv(props.id);
                }
            }
        } catch (error) {
            console.log(error);
        }
    }
    const seeOptions = (
        <>
            <div className="absolute bg-white flex flex-col gap-1 rounded-2xl top-0 right-10 z-1000 p-3 border border-[#ddd]">
                <button onClick={handleDelete} className="cursor-pointer p-1 rounded-[5px] hover:bg-[#ddd]">Delete Card</button>
                <button className="cursor-pointer p-1 rounded-[5px] hover:bg-[#ddd]">Change Color</button>
                <button className="cursor-pointer p-1 rounded-[5px] hover:bg-[#ddd]">Edit card</button>
            </div>
        </>
    )
    return (
        <>
            <div className="relative w-full cursor-pointer p-5 hover:bg-gray-100 rounded-xl border-t border-t-[#ddd] px-5 flex gap-3 items-center">
                <img className="h-11 w-11 rounded-[50%]" src={props.avatar} alt={props.username} />
                <div onClick={handleChatClick} className="flex flex-col gap-1">
                    <h1 className="text-xl ">{props.name}</h1>
                    <p className="text-sm">This is why we have quarelled</p>
                </div>
                <h1 onClick={() => {
                    setShowOption(!showOption)
                }} className="absolute top-2 hover:bg-[#ddd] rounded-[50%] p-2 right-3">
                    <TfiMenuAlt />
                </h1>
                {showOption ? seeOptions : ""}
            </div>
        </>
    )
}

export default ChatDiv
