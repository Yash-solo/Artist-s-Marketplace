import { useState } from "react"
import EditProfile from "./EditProfile"
import ProfileSettings from "./ProfileSettings"
interface userData {
    avatar?: string,
    avgDeliveryDays?: number,
    bio?: string,
    city?: string,
    completedOrdersCount?: number,
    createdAt?: string,
    email?: string,
    isAvailableForCustom?: boolean,
    name?: string,
    role?: string,
    updatedAt?: string,
    username?: string,
    __v?: number,
    _id?: string,
}
interface sellerProps {
    user: userData,
    handleDPEdit: (e: React.ChangeEvent<HTMLInputElement>, file: string | Blob) => void,
    handleEdit: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void,
}

const BuyerProfile = (props: sellerProps) => {
    const [isEdit, setEdit] = useState<boolean>(false);
    const [isSettings, setSettings] = useState<boolean>(false);
    return (
        <>
            {isSettings ? <ProfileSettings role={props.user.role ? props.user.role : "buyers"} /> : ""}
            <hr className="h-0.5 w-full border border-[#ddd]" />
            <div className="p-2 md:px-25">
                {isEdit ? <EditProfile user={props.user} setEdit={setEdit} isEdit={true} handleDPEdit={props.handleDPEdit} handleEdit={props.handleEdit} /> : ""}
                <div className="w-full flex justify-between">
                    <button onClick={() => {
                        setSettings(!isSettings);
                    }} className="bg-gray-200 p-2 cursor-pointer rounded-2xl">Settings</button>
                    <button onClick={() => {
                        setEdit(!isEdit);
                    }} className="bg-gray-200 p-2 cursor-pointer rounded-2xl">Edit Profile</button>
                </div>
            </div>
        </>
    )
}

export default BuyerProfile
