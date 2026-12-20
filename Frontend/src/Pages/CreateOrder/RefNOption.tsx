import { Button } from "flowbite-react"
import { useNavigate } from "react-router-dom"


const RefNOption = () => {
    const navigate = useNavigate();
    const handleNextBtn = () => {
        navigate("/GetCustomBudget");
    }
    return (
        <>
            <div className="h-screen font-['Poppins',sans-serif] w-full flex md:py-3 py-25 flex-col gap-10 items-center px-3 justify-center">
                <div className="p-3 md:p-10 md:scale-110 lg:scale-110 bg-white rounded-2xl border border-[#ddd] shadow-lg shadow-[#ddd]">
                    <h1 className="w-full font-semibold text-[#353535] text-xl md:text-start">Share Your Reference Photo</h1>
                    <p className="text-[#4e4e4e] mt-2 text-sm">Upload the image you want recreated & Add any special details .</p>

                    <form className="p-2 mt-2 flex flex-col gap-2 md:p-0">

                        <label className="p-2 flex flex-col gap-1" htmlFor="style">
                            <span className="font-semibold">Reference Photo</span>
                            <label htmlFor="File Input">
                                <input className="bg-amber-50 rounded-xl border border-[#ddd] w-full p-2 cursor-pointer" type="file" name="photo file" id="photo file" />
                            </label>
                        </label>
                        <label className="p-2 flex flex-col gap-1" htmlFor="Size">
                            <span className="font-semibold">Within how many days you need your artwork?</span>
                            <input className="p-2 bg-gray-50 border border-[#ddd] rounded-xl" type="number" placeholder="ex:- 10 days" />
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

export default RefNOption
