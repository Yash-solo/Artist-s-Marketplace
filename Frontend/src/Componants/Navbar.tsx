import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
interface propsData {
    islogin: boolean,
    name: string | null,
    avtar: string | null,
}
const Navbar = (props: propsData) => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [ispost, setpost] = useState<boolean>(false);
    const navigate = useNavigate();
    const ref = useRef<HTMLInputElement | null>(null);
    const [preview, setPreview] = useState<string>("");

    const handleBtnClick = () => {
        if (ref.current !== null) {
            ref.current.click();
        }
    }

    const handleFileChanges = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    }
    const loginBtn = (
        <>
            <button onClick={() => navigate("/signup")}
                className="text-sm font-medium text-stone-600 hover:text-stone-900">
                Join as Artist
            </button>
            <button onClick={() => navigate("/signin")}
                className="bg-stone-900 text-white text-sm px-4 py-2 rounded-lg hover:bg-stone-800">
                Login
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
                className="text-left py-2 text-stone-600">
                Join as Artist
            </button>

            <button
                onClick={() => {
                    navigate("/signin");
                    setIsMenuOpen(false);
                }}
                className="bg-stone-900 text-white px-4 py-2 rounded-lg">
                Login
            </button>
        </>
    )
    const postArtwork = (
        <>
            <h1 className="w-full flex items-center justify-center fixed top-0 left-0 h-full bg-[rgba(0,0,0,0.5)]">
                <span onClick={() => {
                    setpost(!ispost);
                }}>
                    <img className="h-9 rounded-lg cursor-pointer shadow-[0px_0px_10px_#ddd] w-9 fixed top-15 md:top-5 left-6 md:right-6" src="/src/assets/cross-svgrepo-com.svg" alt="cross" />
                </span>``
                <div className="w-auto overflow-hidden relative z-1000 bg-white rounded-2xl">
                    <div className="text-center px-2 flex justify-between text-lg p-1 w-full bg-[rgba(0,0,0,0.3)]">
                        <span>    </span>
                        <h1>Post</h1>
                        <span className="cursor-pointer">Next</span>
                    </div>
                    <div className="p-8 px-8 md:px-15 md:p-5 flex flex-col gap-2 md:gap-9 items-center justify-center">
                        <img className="max-h-60 w-auto" src={preview !== "" ? preview : "/src/assets/picture.png"} alt="post image" />
                        <input ref={ref} onChange={handleFileChanges} type="file" id="fileInput" style={{ display: "none" }} />
                        <button onClick={handleBtnClick} className="p-2 bg-amber-500 cursor-pointer text-white md:text-lg text-sm hover:-translate-y-0.5 rounded-lg">Get from your Computer</button>
                    </div>

                </div>
            </h1>
        </>
    )
    const showSections = (
        <>
            <ul className="px-2 md:flex hidden lg:text-lg items-center justify-around gap-15">
                <li className="cursor-pointer" onClick={() => {
                    navigate("/")
                }}>Home</li>
                <li onClick={() => {
                    setpost(!ispost);
                }} className="cursor-pointer flex items-center justify-around gap-1">
                    <img className="h-8 w-8" src="/src/assets/plus-svgrepo-com.svg" alt="" />
                    <span>Post</span>
                </li>
                <li className="cursor-pointer">Contact us</li>
            </ul>
            <div onClick={() => {
                navigate("/Profile")
            }} title={props.name !== null ? props.name : ""} className="w-9 border-2 border-red-800 h-9 bg-gray-100 rounded-[50%]">
                <img className="h-full cursor-pointer rounded-[50%] w-full" src={props.avtar || "#"} alt={props.name !== null ? props.name : ""} />
            </div>
        </>
    )

    return (
        <>
            <nav className="bg-white border-b border-stone-200 px-6 lg:px-0 py-4 sticky top-0 z-50">

                <div className="flex justify-around items-center">

                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-amber-700">
                            ApnaArt
                        </span>

                        <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-medium">
                            100% Human Art
                        </span>
                    </div>

                    {props.name ? showSections : ""}

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex gap-4 items-center">
                        {props.avtar ? "" : loginBtn}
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

                {ispost ? postArtwork : ""}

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
                                <li className="cursor-pointer">Contact us</li>
                            </ul></> : ""};
                        {props.islogin ? <>
                        </> : loginforMObile}
                    </div>
                )}

            </nav>
        </>
    )
}

export default Navbar
