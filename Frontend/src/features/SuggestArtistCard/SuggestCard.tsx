import { Badge } from "flowbite-react"
import { CiGift } from "react-icons/ci";
const SuggestCard = () => {
    return (
        <>
            <div className="p-2 w-full flex flex-col gap-2">
                <div className="bg-[#ff541692] p-3 h-50 w-full rounded-4xl">
                    hello
                </div>
                <div className="w-full py-2 gap-2 flex flex-col ">
                    <h1 className="text-lg font-semibold"> Top Best Artist According your query</h1>

                    <div className="flex items-center w-full [&::-webkit-scrollbar]:hidden overflow-x-auto justify-start gap-2">


                        <div className=" h-55 relative shrink-0 rounded-2xl flex flex-col items-end justify-end w-35 md:w-65 md:rounded-4xl p-2 bg-[linear-gradient(to_bottom,#9c91d9,#ee95cb,#ffa9a9,#ffd08e,#feff98)] to-[#feff98] border border-[#cecece]">
                            <div className="rounded-[50%] p-1 absolute overflow-hidden md:top-[20%] top-[13%] md:left-[10%] left-[20%] h-20 w-20 bg-white">
                                <img className="h-full w-full rounded-[50%] object-fit" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL1Pe3YDLu-N_G6wDFrH-U9Ui50691Lxp9KLUv6fZDYQ&s=10" alt="" />
                            </div>
                            <div className="h-auto w-full  p-1 py-3 md:p-2 rounded-2xl bg-white">
                                <h1 className="text-lg font-semibold mb-1 md:w-full md:text-xl md:text-end md:pr-5">Emily Chiou</h1>
                                <span><Badge className="px-2 rounded-2xl  text-[12px] md:px-1 md:w-1/2" color="pink">Pencil sketch</Badge></span>
                                <button className="text-sm flex md:text-lg items-center  border-0 bg-[#161616] mt-3 cursor-pointer p-1.5 px-2  md:rounded-3xl rounded-lg text-white">
                                    <CiGift className="mr-1 h-5 w-5 " />
                                    Send Offer
                                </button>
                            </div>
                        </div>

                        <div className=" h-55 relative shrink-0 rounded-2xl flex flex-col items-end justify-end w-35 md:w-65 md:rounded-4xl p-2 bg-[linear-gradient(to_bottom,#9c91d9,#ee95cb,#ffa9a9,#ffd08e,#feff98)] to-[#feff98] border border-[#cecece]">
                            <div className="rounded-[50%] p-1 absolute overflow-hidden md:top-[20%] top-[13%] md:left-[10%] left-[20%] h-20 w-20 bg-white">
                                <img className="h-full w-full rounded-[50%] object-fit" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL1Pe3YDLu-N_G6wDFrH-U9Ui50691Lxp9KLUv6fZDYQ&s=10" alt="" />
                            </div>
                            <div className="h-auto w-full  p-1 py-3 md:p-2 rounded-2xl bg-white">
                                <h1 className="text-lg font-semibold mb-1 md:w-full md:text-xl md:text-end md:pr-5">Emily Chiou</h1>
                                <span><Badge className="px-2 rounded-2xl  text-[12px] md:px-1 md:w-1/2" color="pink">Pencil sketch</Badge></span>
                                <button className="text-sm flex md:text-lg items-center  border-0 bg-[#161616] mt-3 cursor-pointer p-1.5 px-2  md:rounded-3xl rounded-lg text-white">
                                    <CiGift className="mr-1 h-5 w-5 " />
                                    Send Offer
                                </button>
                            </div>
                        </div>

                        <div className=" h-55 relative shrink-0 rounded-2xl flex flex-col items-end justify-end w-35 md:w-65 md:rounded-4xl p-2 bg-[linear-gradient(to_bottom,#9c91d9,#ee95cb,#ffa9a9,#ffd08e,#feff98)] to-[#feff98] border border-[#cecece]">
                            <div className="rounded-[50%] p-1 absolute overflow-hidden md:top-[20%] top-[13%] md:left-[10%] left-[20%] h-20 w-20 bg-white">
                                <img className="h-full w-full rounded-[50%] object-fit" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL1Pe3YDLu-N_G6wDFrH-U9Ui50691Lxp9KLUv6fZDYQ&s=10" alt="" />
                            </div>
                            <div className="h-auto w-full  p-1 py-3 md:p-2 rounded-2xl bg-white">
                                <h1 className="text-lg font-semibold mb-1 md:w-full md:text-xl md:text-end md:pr-5">Emily Chiou</h1>
                                <span><Badge className="px-2 rounded-2xl  text-[12px] md:px-1 md:w-1/2" color="pink">Pencil sketch</Badge></span>
                                <button className="text-sm flex md:text-lg items-center  border-0 bg-[#161616] mt-3 cursor-pointer p-1.5 px-2  md:rounded-3xl rounded-lg text-white">
                                    <CiGift className="mr-1 h-5 w-5 " />
                                    Send Offer
                                </button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default SuggestCard
