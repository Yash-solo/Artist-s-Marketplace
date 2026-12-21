import { Button } from "flowbite-react"
import { useNavigate } from "react-router-dom"
import { useState } from "react";
const CreateCustom = () => {
    const navigate = useNavigate();
    const [style, setstyle] = useState<string>("Pencil Sketch");
    const [pageSize, setPageSize] = useState<string>("A4");

    const handleNextBtn = () => {
        navigate(`/GetRefNOption?style=${style}&pagesize=${pageSize}`);
    }
    return (
        <>
            <div className="h-screen font-['Poppins',sans-serif] w-full flex md:py-3 py-25 flex-col gap-10 items-center px-3 justify-center">
                <div className="p-3 md:p-10 md:scale-150 lg:scale-110 bg-white rounded-2xl border border-[#ddd] shadow-lg shadow-[#ddd]">
                    <h1 className="w-full font-semibold text-[#353535] text-xl md:text-start">Choose your Style & Size</h1>
                    <p className="text-[#4e4e4e] mt-2 text-sm">Choose your style & size you want your artwork to be.</p>

                    <form className="p-2 mt-2 flex flex-col gap-2 md:p-0">

                        <label className="p-2 flex flex-col gap-1" htmlFor="style">
                            <span className="font-semibold">Style</span>
                            <select onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                setstyle(e.target.value);
                            }} required className="border rounded-xl border-[#ddd] p-2" name="style" id="style">
                                <option value="Pencil Sketch">Pencil Sketch</option>
                                <option value="Water color">Water color</option>
                                <option value="Digital Art">Digital Art</option>
                                <option value="Charcoal">Charcoal</option>
                                <option value="Oil Painting">Oil Painting</option>
                            </select>
                        </label>
                        <label className="p-2 flex flex-col gap-1" htmlFor="Size">
                            <span className="font-semibold">Page-Size</span>
                            <select onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                                setPageSize(e.target.value);
                            }} required className="border rounded-xl border-[#ddd] p-2" name="pagesize" id="pageSize">
                                <option value="A5">A5</option>
                                <option value="A4">A4</option>
                                <option value="A3">A3</option>
                                <option value="A2">A2</option>
                                <option value="A1">A1</option>
                            </select>
                        </label>
                        <div className="w-full flex items-end justify-end">
                            <Button onClick={handleNextBtn} color="yellow" className="bg-linear-to-r cursor-pointer hover:scale-105 transform transition-all duration-150 ease-in-out  shandow-lg shadow-[0px_0px_5px_#ff5e00]  from-orange-500 to-yellow-400">Next</Button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default CreateCustom
