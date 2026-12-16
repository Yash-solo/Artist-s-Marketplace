import { useState } from "react";
import "./style.css"
import SureLogOut from "./SureLogOut";

interface propsData {
    role: string,
}
const ProfileSettings = (props: propsData) => {
    const [isLogOut, setLogOut] = useState<boolean>(false);
    return (
        <>
            <div className="relative  bg-white p-5">
                <div onClick={() => {
                    setLogOut(!isLogOut);
                }} className="cursor-pointer w-full flex items-center gap-2 font-bold text-red-400">
                    <img className="h-5 w-5" src="../src/assets/logout.png" alt="" />
                    <span>Log out</span>
                </div>
            </div>
            {isLogOut ? <SureLogOut role={props.role} setLogOut={setLogOut} isLogOut={isLogOut} /> : ""}
        </>
    )
}

export default ProfileSettings
