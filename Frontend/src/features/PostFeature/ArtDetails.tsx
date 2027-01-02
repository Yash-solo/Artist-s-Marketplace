import { useState } from "react";
import "../../Componants/style.css";

interface ArtDetail {
    Title: string,
    description: string,
    imgURL: string,
    provURL: string,
    category: string,
    size: string,
    listingType: string,
    price: number,
    Currency: "INR" | "USD",
    isSold: boolean
}
interface propsType {
    setPost: (val: boolean) => void,
    imgList: string[],
}

const ArtDetails = (props: propsType) => {
    const [isSold, setSold] = useState<boolean>(false);

    const handleSOld = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSold(e.target.value !== "No" ? true : false);//agar yes select ho to true varna false
    };

    const [artDetails, setartDetails] = useState<ArtDetail>({
        Title: "",
        description: "",
        imgURL: props.imgList[0],
        provURL: props.imgList[1],
        category: "Pencil Sketch",
        size: "A4",
        listingType: "portfolio_sample",
        price: 0,
        Currency: "INR",
        isSold: false
    })
    const handleAddDetail = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        if (name === "price") {
            if (!isSold) {
                return
            }
        }

        //if name exists in art details please set it's name property with it's new value
        if (name in artDetails) {
            setartDetails((prev) => ({
                ...prev,
                [name]: value
            }))
        }
    }

    const priceDetails = (
        <>
            <label htmlFor="pricetag" className="flex flex-col gap-1 p-2">
                <span className="font-semibold">Price</span>
                <input type="number" onChange={handleAddDetail} className="border p-1 focus:outline-0 rounded-lg border-[#8a8989]" placeholder="enter price" name="price" id="pricetag" />
                <select onChange={handleAddDetail} defaultValue={"INR"} className="cursor-pointer" name="Currency" id="priceMed">
                    <option value="INR">INR</option>
                    <option value="USD">USD</option>
                </select>
            </label>
        </>
    )


    const handleShare = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        try {
            //send artdetails via api
            const response = await fetch("http://localhost:3000/ArtworkSave", {
                method: "POST",
                headers: { "Content-type": "application/json" },
                credentials: "include",
                body: JSON.stringify([artDetails])
            })
            if (response) {
                //if success alert with response
                const data = await response.json();
                if (data.success) {
                    alert(data.message);
                    props.setPost(false);
                }
            }
            //handle error while fetching 
        } catch (error) {
            if (error instanceof Error) {
                console.log("Error message:- ", error.message);
            } else {
                console.log(error);
            }
        }
    }


    return (
        <>
            <form className="animationSize md:h-auto h-120 text-white md:grid md:grid-cols-2 p-2 flex flex-col gap-2 overflow-y-auto [&::-webkit-scrollbar]:hidden items-start justify-start">
                {/* title */}
                <div>
                    <label htmlFor="title" className="flex flex-col gap-1 p-2">
                        <h1 className="shrink-0 text-xl font-semibold">Details</h1>
                        <span className="font-semibold">Title</span>
                        <input type="text" onChange={handleAddDetail} spellCheck={false} className="border p-1 focus:outline-0 rounded-lg border-[#8a8989]" id="Title" name="Title" placeholder="Enter Title" />
                    </label>

                    {/* description */}
                    <label htmlFor="description" className="shrink-0 flex flex-col gap-1 p-2">
                        <span className="font-semibold">Description</span>
                        <textarea spellCheck={false} onChange={handleAddDetail} name="description" className="resize-none border h-35 md:min-h-50 min-w-60 lg:w-75 max-w-75 p-1 focus:outline-0 rounded-lg border-[#8a8989]" id="description" placeholder="Enter Description" />
                    </label>

                </div>

                <div className="md:mt-8">
                    {/* category */}
                    <label htmlFor="category" className="flex flex-col gap-1 p-2">
                        <span className="font-semibold">Category</span>
                        <select name="category" defaultValue={"Pencil Sketch"} onChange={handleAddDetail} className="cursor-pointer border border-[#8a8989] rounded-2xl p-1" id="category">
                            <option value="Pencil Sketch">Pencil Sketch</option>
                            <option value="Charcoal">Charcoal</option>
                            <option value="Water color">Water color</option>
                            <option value="Oil Painting">Oil Painting</option>
                            <option value="Digital Art">Digital Art</option>
                        </select>
                    </label>
                    {/* Size */}
                    <label htmlFor="size" className="flex flex-col gap-1 p-2">
                        <span className="font-semibold">Size</span>
                        <select onChange={handleAddDetail} defaultValue={"A4"} className="cursor-pointer border border-[#8a8989] rounded-2xl p-1" name="size" id="size">
                            <option value="A5">A5</option>
                            <option value="A4">A4</option>
                            <option value="A3">A3</option>
                            <option value="A2">A2</option>
                            <option value="A1">A1</option>
                        </select>
                    </label>

                    <label htmlFor="listing" className="flex flex-col gap-1 p-2">
                        <span className="font-semibold">Listing Type</span>
                        <select onChange={handleAddDetail} defaultValue={"portfolio_sample"} className="cursor-pointer border border-[#8a8989] rounded-2xl p-1" name="listingType" id="listing">
                            <option value="ready_to_ship">Ready to ship</option>
                            <option value="portfolio_sample">Portfolio smaple</option>
                        </select>
                    </label>

                    <label htmlFor="sold or not" className="flex flex-col gap-1 p-2">
                        <span className="font-semibold">Is for Sold?</span>
                        <select defaultValue={"No"} onChange={(e) => {
                            handleAddDetail(e);
                            handleSOld(e);
                        }} className="border rounded-lg border-[#8a8989] p-1 cursor-pointer" name="isSold" id="sold or not">
                            <option value={"No"}>No</option>
                            <option value={"Yes"}>Yes</option>
                        </select>
                    </label>

                    {/* show price details only when user wants to sell artwork */}
                    {isSold ? priceDetails : ""}
                    <button onClick={(e) => handleShare(e)} className="w-full p-2 hover:-translate-y-0.5 transform transition-all duration-150 ease-in rounded-lg bg-amber-700 cursor-pointer font-bold text-white">Share</button>
                </div>

            </form >
        </>
    )
}

export default ArtDetails
