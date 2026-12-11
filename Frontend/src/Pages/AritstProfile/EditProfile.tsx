import { useRef, useState } from "react"
import photoCamera from "/src/assets/photo-camera.png";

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
interface propsData {
    handleDPEdit: (e: React.ChangeEvent<HTMLInputElement>, file: string | Blob) => void,
    handleEdit: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void,
    setEdit: (val: boolean) => void,
    isEdit: boolean,
    user: userData,
}

const EditProfile = (props: propsData) => {

    const [previewDp, setPreviewDP] = useState<string | null>(null);//for preview dp
    const ref = useRef<HTMLInputElement>(null);//for input element of file dp 
    const handleDPInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            //generate preview;
            const preview = URL.createObjectURL(file);
            setPreviewDP(preview);

            //let user wait for 3 seconds
            props.handleDPEdit(e, file);

        }
    }
    const handleDPChanges = () => {
        if (ref.current) {
            ref.current.click();

        }
    }

    return (
        <>
            <div className="w-full p-5 fixed z-1000 flex items-center justify-start flex-col gap-5 top-17 left-0 h-full bg-[rgba(255,255,255,0.3)] backdrop-blur-[5px]">
                <div className="w-full overflow-y-auto [&::-webkit-scrollbar]:hidden h-[85%] border border-[#ddd] shadow-[0px_0px_10px_#ddd] p-6 bg-white rounded-2xl">
                    <form className="grid grid-cols-1 md:grid-cols-1 gap-2">

                        <label className="w-full flex items-center justify-between">
                            <h1 className="text-lg">Edit Profile</h1>
                            <button onClick={() => {
                                props.setEdit(!props.isEdit);
                            }} type="button" className="px-3 p-1 text-[#1d1d1d] rounded-2xl cursor-pointer text-lg bg-[#e0e0e0]">Done</button>

                        </label>

                        <input name="avatar" onChange={(e) => handleDPInput(e)} ref={ref} type="file" className="hidden" />
                        <label htmlFor="imgChange">
                            <button onClick={handleDPChanges} type="button" className="relative overflow-hidden flex items-center justify-center bg-[url('/src/assets/photo-camera.png')] h-30 border border-[#ddd] cursor-pointer w-30 rounded-full bg-gray-100">
                                <img className="h-full w-full absolute opacity-25" src={previewDp ? previewDp : props.user.avatar} alt="profile photo" />
                                <img className="h-10 w-10" src={photoCamera} alt="profile photo" />
                            </button>
                        </label>
                        <br />
                        <label className="shrink-0 flex flex-col gap-2" htmlFor="name">
                            Name
                            <input onChange={props.handleEdit} name={"name"} value={props.user.name} spellCheck={false} type="text" id="name" className="p-2 rounded-[5px] border border-[#ddd]" placeholder="Enter name" />
                        </label>
                        <label className="shrink-0 flex flex-col gap-2" htmlFor="username">
                            Username
                            <input onChange={props.handleEdit} name="username" value={props.user.username} spellCheck={false} type="text" id="username" className="p-2 rounded-[5px] border border-[#ddd]" placeholder="Change username" />
                        </label>
                        <label className="shrink-0 flex flex-col gap-2" htmlFor="cityname">
                            City/Town
                            <input onChange={props.handleEdit} name="city" value={props.user.city} spellCheck={false} type="text" id="cityname" className="p-2 rounded-[5px] border border-[#ddd]" placeholder="Enter city name" />
                        </label>
                        <label className="shrink-0 flex flex-col gap-2" htmlFor="bio">
                            Bio
                            <textarea onChange={props.handleEdit} name="bio" value={props.user.bio} placeholder="Enter your Bio here" className="border resize-none rounded-lg p-2 h-20 border-[#ddd]" id="bio"></textarea>
                        </label>
                        <label htmlFor="shrink-0 interested  fields">
                            Select your interests
                            <select className="p-2 shrink-0 " multiple={true} name="interests" id="interests">
                                <option className="p-1" value="Sketching">Sketching</option>
                                <option className="p-1" value="Painting">Painting</option>
                                <option className="p-1" value="Oil painting">Oil Painting</option>
                                <option className="p-1" value="Charcol">Charcol</option>
                            </select>
                        </label>
                        <hr className="border-[#ddd]" />
                        <label className="shrink-0 flex w-full justify-between " htmlFor="orders">
                            <span className="text-lg">Taking Custom Orders</span>
                            <select className="p-1 focus:outline-0 shrink-0 " name="orders" id="orders">
                                <option className="p-1" value="Sketching">Yes</option>
                                <option className="p-1" value="Painting">No</option>
                            </select>
                        </label>
                        <br />
                        <label htmlFor="DelivaryDays">
                            Average Delivary Days
                        </label>
                        <input onChange={props.handleEdit} name="avgDeliveryDays" value={props.user.avgDeliveryDays} spellCheck={false} type="number" id="DelivaryDays" className="p-2 rounded-[5px] border border-[#ddd]" placeholder="Enter average delivary days" />

                    </form>
                </div>
            </div>
        </>
    )
}

export default EditProfile
