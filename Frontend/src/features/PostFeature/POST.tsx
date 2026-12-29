//this componant is basically for posting a artwork 
import { useState, useRef } from "react";
import ArtDetails from "./ArtDetails";
import Evidence from "./Evidence";
interface propsdata {
    setpost: (val: boolean) => void,
    ispost: boolean,
}

const POST = (props: propsdata) => {

    const [current, setCurrent] = useState<number>(0);

    //input file element for both 
    const ref = useRef<HTMLInputElement>(null);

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

    const forPOST = (
        <>
            <div className="animationSize p-5 px-5 md:px-20 md:p-5 flex flex-col gap-2 md:gap-9 items-center justify-center">
                <img className=" rounded-2xl max-h-50 md:max-h-70 w-auto" src={preview1 !== null ? preview1 : "/src/assets/picture.png"} alt="post image" />
                <input ref={ref} multiple onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFileChanges(e, setpreview1)} type="file" id="fileInput" style={{ display: "none" }} />
                <button onClick={() => handleBtnClick(ref)} className="p-2 transition-all duration-100 transform bg-amber-700 cursor-pointer text-white md:text-lg text-sm hover:-translate-y-0.5 rounded-lg">Get from Computer</button>
            </div>
        </>
    )



    const newList = [forPOST, <Evidence handleBtnClick={handleBtnClick} setpreview={setpreview2} preview={preview2} handleFileChanges={handleFileChanges} />, <ArtDetails setPost={props.setpost} imgList={ImgList} />];

    async function uploadImage() {
        try {
            //first verify the user
            const response = await fetch("http://localhost:3000/userVerify", {
                method: "POST",
                headers: { "Content-type": "application/json" },
                credentials: "include",
                body: JSON.stringify([{ message: "checkUser" }])
            })
            if (response.ok) {
                const data = await response.json();

                const uploadFile = async () => {
                    if (selectedFile === null) return;

                    const formData = new FormData();

                    formData.append("file", selectedFile);
                    formData.append("upload_preset", "Artwork_Preset");

                    return fetch(
                        `https://api.cloudinary.com/v1_1/${data.data.cloudinary_name}/image/upload`,
                        {
                            method: "POST",
                            body: formData
                        }
                    )
                        .then(response => response.json())
                        .then((data) => {
                            setImgList((prev) => {
                                if (prev.length === 2) {
                                    return [data.url]
                                }
                                return [...prev, data.url]
                            })
                        });

                };

                //only upload to cloudinary if the user verified! 
                if (data.success) {
                    await uploadFile();
                    console.log(data.message);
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

    return (
        <>
            <div className="w-full  flex items-center p-3 justify-center fixed top-0 left-0 h-full bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px]">
                <div className="relative md:max-w-120 w-full rounded-2xl flex items-center justify-center p-2 h-full border border-[#7a7a7a] bg-[rgba(0,0,0,0.5)]">
                    <span className="font-bold absolute top-5 left-5 text-[#ddd]">POST</span>
                    <span onClick={() => {
                        props.setpost(!props.ispost);
                    }}>
                        <img className="h-5 rounded-lg cursor-pointer w-5 fixed top-5 md:top-5 right-5 md:right-6" src="/src/assets/close.png" alt="cross" />
                    </span>
                    <button onClick={() => {
                        setCurrent(current - 1);
                    }} className={`p-2  px-3 bg-amber-700  font-semibold absolute bottom-5 left-5 hover:-translate-y-0.5  transform transition-all duration-150 cursor-pointer rounded-lg text-white ${current !== 0 ? "flex" : "hidden"}`}>Previous</button>
                    <button onClick={async () => {
                        await uploadImage();
                        setCurrent((prev) => prev + 1);
                    }} className={`p-2  px-3 bg-amber-700 font-semibold absolute bottom-5 right-5 hover:-translate-y-0.5  transform transition-all duration-150 cursor-pointer rounded-lg text-white ${current !== 2 ? "flex" : "hidden"}`}>Next</button>

                    {newList[current]}
                </div>
                {/* <div className="overflow-hidden animationSize relative z-1000 bg-white rounded-2xl">
                    <div className="text-center px-2 flex justify-between text-lg p-1 w-full bg-[rgba(0,0,0,0.3)]">
                        <span className="cursor-pointer" >{current !== 0 ? "previous" : ""}</span>
                        <h1>Post</h1>
                        <span onClick={async () => {
                            uploadImage();
                            setCurrent(current + 1);
                            console.log("there is current image link:- ", ImgList);
                        }} className="cursor-pointer">
                            {current !== 2 ? "Next" : ""}
                        </span>
                    </div>
                    {newList[current]}
                </div> */}
            </div>
        </>
    )
}

export default POST
