import { useState } from "react";

const ArtDetails = () => {
    const [isSold, setSold] = useState<boolean>(false);
    const handleSOld = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSold(e.target.value !== "No" ? true : false);//agar yes select ho to true varna false
    };
    const priceDetails = (
        <>
            <label htmlFor="pricetag" className="flex flex-col gap-1 p-2">
                <span className="font-semibold">Price</span>
                <input type="number" className="border p-1 focus:outline-0 rounded-lg border-[#ddd]" placeholder="enter price" name="pricetag" id="pricetag" />
                <select className="cursor-pointer" name="priceMed" id="priceMed">
                    <option value="INR">INR</option>
                    <option value="USD">USD</option>
                </select>
            </label>
        </>
    )
    return (
        <>
            <form className="p-2 flex md:grid md:grid-cols-2 flex-col gap-2 h-100 overflow-y-auto [&::-webkit-scrollbar]:hidden items-start justify-start">
                {/* title */}
                <h1 className="shrink-0 font-bold">Details</h1>
                <label htmlFor="title" className="flex flex-col gap-1 p-2">
                    <span className="font-semibold">Title</span>
                    <input type="text" spellCheck={false} className="border p-1 focus:outline-0 rounded-lg border-[#ddd]" id="title" placeholder="Enter Title" />
                </label>

                {/* description */}
                <label htmlFor="description" className="shrink-0 flex flex-col gap-1 p-2">
                    <span className="font-semibold">Description</span>
                    <textarea spellCheck={false} className="resize-none border p-1 focus:outline-0 rounded-lg border-[#ddd]" id="description" placeholder="Enter Description" />
                </label>

                {/* category */}
                <label htmlFor="category" className="flex flex-col gap-1 p-2">
                    <span className="font-semibold">Category</span>
                    <select name="category" className="cursor-pointer border border-[#ddd] rounded-2xl p-1" id="category">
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
                    <select className="cursor-pointer border border-[#ddd] rounded-2xl p-1" name="size" id="size">
                        <option value="A5">A5</option>
                        <option value="A4">A4</option>
                        <option value="A3">A3</option>
                        <option value="A2">A2</option>
                        <option value="A1">A1</option>
                    </select>
                </label>

                <label htmlFor="listing" className="flex flex-col gap-1 p-2">
                    <span className="font-semibold">Listing Type</span>
                    <select defaultValue={"Portfolio sample"} className="cursor-pointer border border-[#ddd] rounded-2xl p-1" name="listing" id="listing">
                        <option value="Ready to ship">Ready to ship</option>
                        <option value="Portfolio sample">Portfolio smaple</option>
                    </select>
                </label>

                <label htmlFor="sold or not" className="flex flex-col gap-1 p-2">
                    <span className="font-semibold">Is for Sold?</span>
                    <select defaultValue={"No"} onChange={handleSOld} className="border rounded-lg border-[#ddd] p-1 cursor-pointer" name="sold or not" id="sold or not">
                        <option value={"No"}>No</option>
                        <option value={"Yes"}>Yes</option>
                    </select>
                </label>

                {/* show price details only when user wants to sell artwork */}
                {isSold ? priceDetails : ""}

                <button className="w-full p-2 hover:-translate-y-0.5 transform transition-all duration-150 ease-in rounded-lg bg-[#c10000] cursor-pointer font-bold text-white">Share</button>
            </form >
        </>
    )
}

export default ArtDetails
