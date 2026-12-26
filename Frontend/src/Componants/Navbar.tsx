import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css"
import { FiLogIn } from "react-icons/fi";
import { IoPersonAddSharp } from "react-icons/io5";
import POST from "../features/PostFeature/POST";
import { FaHome } from "react-icons/fa";
import { BsLayoutSidebarReverse } from "react-icons/bs";
import { BsBoxSeam } from "react-icons/bs";
import { RiCompassDiscoverFill } from "react-icons/ri";
import { FaSquarePlus } from "react-icons/fa6";
import { IoIosSearch } from "react-icons/io";

interface propsData {
    islogin: boolean,
    role: string,
    name: string | null,
    avtar: string | null,
}

const Navbar = (props: propsData) => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [isLapMenuOpen, setLapMenu] = useState<boolean>(false);
    const navigate = useNavigate();
    const [ispost, setpost] = useState<boolean>(false);


    const loginBtn = (
        <>
            <button onClick={() => navigate("/signup")}
                className="text-sm md:text-xl font-medium cursor-pointer flex items-center justify-center hover:text-stone-900">
                <IoPersonAddSharp className="h-5 w-5 mr-2" />
                {isLapMenuOpen ? <span className="text-sm">Join as Artist</span> : ""}
            </button>
            <button onClick={() => navigate("/signin")}
                className="bg-stone-900 md:w-full flex items-center justify-center cursor-pointer text-white text-sm px-4 py-2 rounded-lg hover:bg-stone-800">
                <FiLogIn className="h-5 w-5 mr-2" />
                {isLapMenuOpen ? <span>Login</span> : ""}
            </button>
        </>
    )
    const loginforMObile = (
        <>
            <button
                onClick={() => {
                    navigate("/signup");
                    setIsMenuOpen(false);
                }}
                className="text-left py-2 flex items-center justify-center text-stone-600">
                <IoPersonAddSharp className="h-5 w-5 mr-2" />
                Join as Artist
            </button>

            <button
                onClick={() => {
                    navigate("/signin");
                    setIsMenuOpen(false);
                }}
                className="bg-stone-900 text-white flex items-center justify-center px-4 py-2 rounded-lg">
                <FiLogIn className="h-5 w-5 mr-2" />
                Login
            </button>
        </>
    )

    const showSections = (
        <>
            <ul className="md:flex hidden flex-col w-full text-center items-center gap-5 py-5 px-5 text-xl">
                <li className="cursor-pointer flex items-center gap-2 justify-center hover:bg-orange-100 p-2 rounded-sm w-full" onClick={() => {
                    navigate("/")
                }}>
                    < FaHome title="Home" />
                    {isLapMenuOpen ? <span>Home</span> : ""}
                </li>
                {props.role === "buyer" ? <>
                    <li className="cursor-pointer flex items-center gap-2 justify-center hover:bg-orange-100 p-2 rounded-sm w-full">
                        < BsBoxSeam title="Orders" />
                        {isLapMenuOpen ? <span>Orders</span> : ""}</li>
                </> : <li onClick={() => {
                    setpost(!ispost);
                }} className="cursor-pointer flex items-center justify-center gap-2 hover:bg-orange-100 p-2 rounded-sm w-full">
                    <FaSquarePlus title="Post Art" />
                    {isLapMenuOpen ? <span>Post Art</span> : ""}
                </li>}

                <li onClick={() => {
                    navigate("/ArtDiscover");
                }} className="cursor-pointer flex items-center gap-2 justify-center hover:bg-orange-100 p-2 rounded-sm w-full">
                    < IoIosSearch title="Search" className="h-7 w-7" />
                    {isLapMenuOpen ? <span>Search</span> : ""}
                </li>
                <li onClick={() => {
                    navigate("/inbox/chat");
                }} className="cursor-pointer flex items-center gap-2 justify-center hover:bg-orange-100 p-2 rounded-sm w-full">
                    <RiCompassDiscoverFill title="Messages" className="h-5 w-5" />
                    {isLapMenuOpen ? <span>Messages</span> : ""}
                </li>
            </ul>
            <div onClick={() => {
                navigate("/Profile")
            }} title={props.name !== null ? props.name : ""} className="flex md:absolute md:bottom-15 items-center justify-center w-auto md:w-full gap-2 rounded-sm md:bg-amber-100  md:py-4 md:px-4 cursor-pointer ">
                <img className="h-10  object-fit rounded-[50%] w-10 md:h-7 md:w-7" src={props.avtar || "#"} alt={props.name !== null ? props.name : ""} />
                {isLapMenuOpen ? <span className="text-xl hidden md:flex">Profile</span> : ""}
            </div>
        </>
    )



    return (
        <>
            <nav className={`bg-white relative md:h-screen ${isLapMenuOpen ? "md:w-60" : "md:w-20"} md:shadow-[0px_0px_5px_rgba(0,0,0,0.1)] md:border-r md:border-r-[#ddd] border-b border-stone-200 px-6 lg:px-0 py-4 transform transition-all duration-150 ease-in-out top-0 z-50`}>

                <div className="flex md:flex-col flex-row justify-around items-center">

                    <div className={`md:flex hidden w-full items-center px-5 mb-5 ${isLapMenuOpen ? "justify-end" : "justify-center"}`}>
                        <BsLayoutSidebarReverse onClick={() => {
                            setLapMenu(!isLapMenuOpen);
                        }} className="h-auto w-auto cursor-pointer" />
                    </div>
                    {/* Logo */}
                    {isLapMenuOpen === false ? <><h1 className="hidden md:flex text-2xl font-bold text-amber-700">A</h1></> : <>
                        <div className="md:flex hidden md:flex-col flex-row items-center gap-2">
                            <span className="text-2xl font-bold text-amber-700">
                                ApnaArt
                            </span>

                            <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-medium">
                                100% Human Art
                            </span>
                        </div>
                    </>}

                    <div className="flex md:hidden md:flex-col flex-row items-center gap-2">
                        <span className="text-2xl font-bold text-amber-700">
                            ApnaArt
                        </span>

                        <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-medium">
                            100% Human Art
                        </span>
                    </div>

                    {props.name ? showSections : ""}

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex md:flex-col py-10 gap-4 items-center">
                        {props.islogin ? "" : loginBtn}
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden text-2xl"
                        aria-label="Toggle navigation menu"
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? "✕" : "☰"}
                    </button>

                </div>

                {ispost ? <POST setpost={setpost} ispost={ispost} /> : ""}

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden flex flex-col gap-3 pt-4">
                        {props.islogin ? <>
                            <ul className="px-2 md:hidden flex flex-col lg:text-lg items-center justify-around gap-10">
                                <li className="cursor-pointer" onClick={() => {
                                    navigate("/");
                                }}>Home</li>
                                <li onClick={() => {
                                    setpost(!ispost);
                                }} className="cursor-pointer flex items-center justify-around gap-1">
                                    <img className="h-8 w-8" src="/src/assets/plus-svgrepo-com.svg" alt="" />
                                    <span>Post</span>
                                </li>
                                <li onClick={() => {
                                    navigate("/ArtDiscover");
                                }} className="cursor-pointer">Discover</li>
                                <li onClick={() => {
                                    navigate("/inbox/chat");
                                }} className="cursor-pointer flex items-center gap-2 justify-center hover:bg-orange-100 p-2 rounded-sm w-full">
                                    <RiCompassDiscoverFill className="h-5 w-5" />
                                    Messages
                                </li>

                            </ul></> : ""}
                        {props.islogin ? <>
                        </> : loginforMObile}
                    </div>
                )}

            </nav>
        </>
    )
}

export default Navbar
