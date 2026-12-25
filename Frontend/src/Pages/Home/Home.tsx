import { Button } from "flowbite-react";
import { BiSolidPurchaseTag } from "react-icons/bi";
import "./style.css"
import mainBg from "/src/assets/aesthetic_curve-1797579376185.svg"
import { useNavigate } from "react-router-dom";
import ChatHome from "../../features/ChatButtonforHome/ChatHome";
const Home = () => {
    const navigate = useNavigate();

    const handleGetCustom = () => {
        navigate("/GetCustomArt");
    }
    return (
        <>
            <div className="w-full relative h-90 p-3 flex items-center justify-around">
                <img className="absolute top-0 h-full w-full left-0 object-fit" src={mainBg} alt="" />
                <div className="h-full w-full z-10 flex flex-col gap-5 items-center justify-center">
                    <span className="bg-[rgba(0,0,0,0.2)] rounded-3xl border border-[#131313] text-[#000000] text-xs font-medium px-1.5 py-0.5 ">Buy Custom Art By Verified Artists</span>
                    <span className="font-serif font-bold text-3xl text-center text-[#2f0200]">Welcome to APNA Artist</span>
                    <Button onClick={handleGetCustom} color="yellow" className="cursor-pointer bg-linear-to-bl from-orange-300 via-orange-500 hover:bg-linear-to-l to-red-800 hover:scale-105 transform transition-all duration-250 ease-in-out">
                        <BiSolidPurchaseTag className="mr-2 h-5 w-5" />
                        <span className="font-bold">Get Custom Artwork</span>
                    </Button>
                </div>

                <ChatHome />
            </div>

        </>
    )
}

export default Home
