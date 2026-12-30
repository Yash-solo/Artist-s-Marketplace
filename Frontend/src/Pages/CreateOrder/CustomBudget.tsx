import { Button } from "flowbite-react"
import { useLocation, useNavigate, useSearchParams } from "react-router-dom"

const CustomBudget = () => {
    const navigate = useNavigate();
    const location = useLocation();


    const [budgetsearchParams] = useSearchParams();

    //set budget params
    const setParams = (e: React.ChangeEvent<HTMLSelectElement>) => {
        budgetsearchParams.set(e.target.name, e.target.value);
    }

    //handle next btn so user can go threw the next page
    const handleNextBtn = () => {
        navigate(`/SuggestArtist?${budgetsearchParams.toString()}`, { state: { refFile: location.state?.refFile } });
    }
    return (
        <div className="h-screen font-['Poppins',sans-serif] w-full flex md:py-3 py-25 flex-col gap-10 items-center px-3 justify-center">
            <div className="p-3 md:p-10 md:scale-110 lg:scale-110 bg-white rounded-2xl border border-[#ddd] shadow-lg shadow-[#ddd]">
                <h1 className="w-full font-semibold text-[#353535] text-xl md:text-start">Set your Budget</h1>
                <p className="text-[#4e4e4e] mt-2 text-sm"> Choose a price range that works best for you</p>

                <form className="p-2 mt-2 flex flex-col gap-2 md:p-0">
                    <div className="p-1">
                        <label className="flex flex-col gap-2" htmlFor="getBudget">
                            <span>Budget</span>
                            <select name="Budget" onChange={setParams} className="w-full p-2 border border-[#ddd] rounded-xl" id="getBudget">
                                <option value="2000">Under 2000</option>
                                <option value="3000">Under 3000</option>
                                <option value="5000">Under 5000</option>
                                <option value="10000">Under 10000</option>
                                <option value="1000">Under 1000</option>
                                <option value="500">Under500</option>
                            </select>
                        </label>
                    </div>
                    <div className="w-full flex items-end justify-end">
                        <Button onClick={handleNextBtn} color="yellow" className="bg-linear-to-r cursor-pointer hover:scale-105 transform transition-all duration-150 ease-in-out  shandow-lg shadow-[0px_0px_5px_#ff5e00]  from-orange-500 to-yellow-400">Next</Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default CustomBudget
