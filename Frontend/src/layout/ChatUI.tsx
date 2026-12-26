import { RiCompassDiscoverFill } from "react-icons/ri";

import { FaAngleLeft } from "react-icons/fa";
interface propsData {
    nextPerson: string,
    name: string,
    setSeeMessage?: (val: boolean) => void,
    username: string,
    avatar: string,
}
const ChatUI = (props: propsData) => {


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

                </div>
                <div className="flex gap-1 p-2 border-t border-t-[#ddd] items-center">
                    <div className="w-full h-9 flex items-center ">
                        <input type="text" className="h-7 focus:outline-0 px-2 w-auto rounded-2xl" placeholder="Send Message" />
                    </div>
                    <RiCompassDiscoverFill className="cursor-pointer h-9 w-9" />
                </div>
            </div >
        </>
    )
}

export default ChatUI
