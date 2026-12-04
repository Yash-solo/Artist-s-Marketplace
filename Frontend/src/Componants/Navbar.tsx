import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ArtDetails from "./ArtDetails";
import "./style.css"
interface propsData {
    islogin: boolean,
    name: string | null,
    avtar: string | null,
}
const Navbar = (props: propsData) => {
    const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
    const [ispost, setpost] = useState<boolean>(false);
    const navigate = useNavigate();
    const [current, setCurrent] = useState<number>(0);

    //input file element for both 
    const ref = useRef<HTMLInputElement>(null);
    const ref2 = useRef<HTMLInputElement>(null);

    //file list for both previews
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    //show preview image
    const [preview1, setpreview1] = useState<string | null>(null);
    const [preview2, setpreview2] = useState<string | null>(null);

    //sendingPhoto
    const [ImgList, setImgList] = useState<string[]>([]);

    //handle click
    const handleBtnClick = (ref: React.RefObject<HTMLInputElement | null>) => {
        if (ref === null) return;

        //click on the actuall input form
        if (ref.current) {
            ref.current.click();
        }
    }

    const handleFileChanges = (e: React.ChangeEvent<HTMLInputElement | null>, setpreview: React.Dispatch<React.SetStateAction<string | null>>) => {
        //access browser's FileList special object that stores file info
        const file = e.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            //create local preview
            const preview = URL.createObjectURL(file);
            //if image is not null
            setpreview(preview);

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
    const forPOST = (
        <>
            <div className="animationSize p-5 px-5 md:px-20 md:p-5 flex flex-col gap-2 md:gap-9 items-center justify-center">
                <img className=" rounded-2xl max-h-50 md:max-h-70 w-auto" src={preview1 !== null ? preview1 : "/src/assets/picture.png"} alt="post image" />
                <input ref={ref} multiple onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFileChanges(e, setpreview1)} type="file" id="fileInput" style={{ display: "none" }} />
                <button onClick={() => handleBtnClick(ref)} className="p-2 transition-all duration-100 transform bg-[#8f1e1e] cursor-pointer text-white md:text-lg text-sm hover:-translate-y-0.5 rounded-lg">Get from Computer</button>
            </div>
        </>
    )

    const forevidence = (
        <>
            <div className="animationSize p-5 px-5 md:px-20 md:p-5 flex flex-col gap-2 md:gap-9 items-center justify-center">
                <img className=" rounded-2xl max-h-50 md:max-h-70 w-auto" src={preview2 !== null ? preview2 : "/src/assets/evidence.png"} alt="post image" />
                <input ref={ref2} multiple onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFileChanges(e, setpreview2)} type="file" id="fileInput" style={{ display: "none" }} />
                <button onClick={() => handleBtnClick(ref2)} className="p-2 transition-all duration-100 transform bg-[#8f1e1e] cursor-pointer text-white md:text-lg text-sm hover:-translate-y-0.5 rounded-lg">Get from Computer</button>
            </div>
        </>
    )


    const newList = [forPOST, forevidence, <ArtDetails setPost={setpost} imgList={ImgList} />];
    async function uploadImage() {
        try {
            //first verify the user
            const response = await fetch("http://localhost:3000/userVerify", {
                method: "POST",
                headers: { "Content-type": "application/json" },
                credentials: "include",
                body: JSON.stringify([{ message: "checkUser" }])
            })
            if (response) {
                const data = await response.json();

                const uploadFile = async () => {
                    if (selectedFile === null) return;

                    const formData = new FormData();

                    formData.append("file", selectedFile);
                    formData.append("upload_preset", "Artwork_Preset");

                    await fetch(
                        `https://api.cloudinary.com/v1_1/${data.data.cloudinary_name}/image/upload`,
                        {
                            method: "POST",
                            body: formData
                        }
                    )
                        .then(response => response.json())
                        .then((data) => {
                            if (ImgList.length === 2) {
                                setImgList([]);
                            }
                            setImgList([
                                ...ImgList,
                                data.url
                            ])
                        });

                };

                //only upload to cloudinary if the user verified! 
                if (data.success) {
                    console.log(ImgList);
                    console.log(data.message);
                    uploadFile();
                }
            }

        } catch (error: unknown) {
            //handle error 
            if (error instanceof Error) {
                console.log("Error came:- ", error.message);
            } else {
                console.log("error came:- ", error);
            }
        }
    }
    const postArtwork = (
        <>
            <h1 className="w-full flex items-center justify-center fixed top-0 left-0 h-full bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px]">
                <span onClick={() => {
                    setpost(!ispost);
                }}>
                    <img className="h-5 rounded-lg cursor-pointer w-5 fixed top-15 md:top-5 right-5 md:right-6" src="/src/assets/close.png" alt="cross" />
                </span>
                <div className="overflow-hidden animationSize relative z-1000 bg-white rounded-2xl">
                    <div className="text-center px-2 flex justify-between text-lg p-1 w-full bg-[rgba(0,0,0,0.3)]">
                        <span className="cursor-pointer" onClick={() => {
                            setCurrent(current - 1);
                        }}>{current !== 0 ? "previous" : ""}</span>
                        <h1>Post</h1>
                        <span onClick={() => {
                            setCurrent(current + 1);
                            uploadImage();
                        }} className="cursor-pointer">
                            {current !== 2 ? "Next" : ""}
                        </span>
                    </div>
                    {newList[current]}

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
