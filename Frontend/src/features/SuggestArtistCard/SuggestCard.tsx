
import { Badge } from "flowbite-react"
import { CiGift } from "react-icons/ci";
interface propsData {
    Name?: string,
    avatar?: string,
    username: string,
    setShowProfile: (val: boolean) => void,
    setProfileData: (val: setProfileData) => void,
}
interface setProfileData {
    name: string,
    username: string,
}
const SuggestCard = (props: propsData) => {
    const handlecardClick = () => {
        props.setShowProfile(true);
        if (props.Name) {
            props.setProfileData({ name: props.Name, username: props.username });
        }
    }
    const handleSendOfferBtn = () => {
        alert("Offer sended");
    }
    return (
        <>
            <div onClick={handlecardClick} className=" h-55 relative transform transition-all hover:shadow-[0px_0px_15px_#9C91D9] duration-150 ease-in-out shrink-0 hover:scale-102 rounded-2xl flex flex-col items-end justify-end w-35 md:w-65 md:rounded-4xl p-2 bg-[linear-gradient(to_bottom,#ff6a6a,#ff8a62,#ffa961,#ffc86b,#ffe57f)] border border-[#cecece]">
                <div className="rounded-[50%] p-1 absolute overflow-hidden md:top-[20%] top-[13%] md:left-[10%] left-[20%] h-20 w-20 bg-white">
                    <img className="h-full w-full rounded-[50%] object-fit" src={props.avatar} alt="" />
                </div>
                <div className="h-auto w-full  p-1 py-3 md:p-2 rounded-2xl bg-white">
                    <h1 className="text-lg font-semibold mb-1 md:w-full md:text-xl md:text-end md:pr-5">{props.Name}</h1>
                    <span><Badge className="px-2 rounded-2xl  text-[12px] md:px-1 md:w-1/2" color="pink">Pencil sketch</Badge></span>
                    <button onClick={handleSendOfferBtn} className="text-sm hover:scale-102 transform transition-all duration-150 flex md:text-lg items-center  border-0 bg-[#161616] mt-3 cursor-pointer p-1.5 px-2  md:rounded-3xl rounded-lg text-white">
                        <CiGift className="mr-1 h-5 w-5 " />
                        Send Offer
                    </button>
                </div>
            </div>
        </>
    )
}

export default SuggestCard
