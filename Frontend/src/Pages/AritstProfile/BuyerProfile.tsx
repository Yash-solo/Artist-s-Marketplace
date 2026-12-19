import { useEffect, useState } from "react"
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
    const [accountcreated, setAccountcreted] = useState<string>();

    useEffect(() => {
        function callBack() {
            const createdAt: string | undefined = props.user.createdAt;
            if (createdAt) {

                const dateObj = new Date(createdAt);
                const DateinFormate = dateObj.toLocaleDateString("en-IN", {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                })
                setAccountcreted(DateinFormate);
            }
        }
        callBack();
    }, [props.user])


    return (
        <>
            <div className="w-full">
                {isSettings ? <ProfileSettings role={props.user.role ? props.user.role : "buyers"} /> : ""}
                <hr className="h-0.5 w-full border border-[#ddd]" />
                <div className="p-2 ">
                    {isEdit ? <EditProfile user={props.user} setEdit={setEdit} isEdit={true} handleDPEdit={props.handleDPEdit} handleEdit={props.handleEdit} /> : ""}
                    <div className="w-full flex justify-between">
                        <button onClick={() => {
                            setSettings(!isSettings);
                        }} className="bg-gray-200 p-2 cursor-pointer rounded-2xl">
                            <img className="h-5 w-5" src="/src/assets/settings.png" alt="" />
                        </button>
                        <button onClick={() => {
                            setEdit(!isEdit);
                        }} className="bg-gray-200 p-2 cursor-pointer rounded-2xl">Edit Profile</button>
                    </div>
                </div>
                <div className="w-full mt-5  px-5  flex flex-col gap-5 items-center md:flex-row">
                    <div className="p-3 w-[90%] lg:max-w-100 rounded-2xl flex flex-col gap-2 bg-[#ffeca9] border border-[#ffc796]">
                        <div className="h-25 w-25 overflow-hidden border-2 border-[#a2deff] rounded-[50%]">
                            <img className="object-cover" src={props.user.avatar} alt="Profile Picture" />
                        </div>
                        <ul className="flex flex-col gap-1">
                            <li className="text-lg">{props.user.name}</li>
                            <li className="text-[#494949]"> {props.user.username}</li>
                        </ul>
                        <h1 className="font-semibold">🚩Location - {props.user.city}</h1>
                        <h1 className="text-[#353535]">{props.user.bio}</h1>
                        <h1 className="text-[#1e1e1e]">Joined {accountcreated}</h1>
                    </div>

                    <div className="w-full rounded-2xl border border-[#ddd]">

                    </div>
                </div>
            </div>
        </>
    )
}

export default BuyerProfile
