import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

const DiscoverArt = () => {
    const [searchparams] = useSearchParams();
    function debounce<Args extends unknown[], Return>(fn: (...args: Args) => Return, delay: number) {
        let timer: ReturnType<typeof setTimeout>;

        return (...args: Args): void => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                fn(...args);
            }, delay)
        }
    }

    const newData = useMemo(() => debounce(discoverFn, 1000), []);

    function discoverFn() {
        return "hello"
    }

    return (
        <>
            <div className="p-3 flex flex-col  font-['Mozilla_Headline',sans-serif] bg-[#ffffff] gap-4 items-center md:px-25 ">

                <div className="grid rounded-2xl text-[#5a0010] md:p-3 md:grid-cols-5 grid-cols-2 gap-3  border border-[#ddd] bg-[#f5f5f5] p-2 list-none">
                    <label className="flex  flex-col gap-1" htmlFor="Currency">
                        <span className="font-semibold">Currency</span>
                        <select className="border rounded-lg p-1 border-[#9e9e9e]" name="Currency" id="Currency">
                            <option value="INR">INR</option>
                            <option value="USD">USD</option>
                        </select>
                    </label>
                    <label className="flex flex-col gap-1" htmlFor="Price">
                        <span className="font-semibold">Price</span>
                        <select onChange={() => {
                            console.log(searchparams.get("isyou"));
                        }} className="border rounded-lg p-1 border-[#9e9e9e]" name="Price" id="Price">
                            <option value="Any">Any</option>
                            <option value="Under 1000">Under 1000</option>
                            <option value="Under 2000">Under 2000</option>
                            <option value="Under 4000">Under 4000</option>
                            <option value="Greater 4000">Greater 4000</option>
                        </select>
                    </label>

                    <label className="flex flex-col gap-1" htmlFor="Listing Type">
                        <span className="font-semibold">Listing Type</span>
                        <select onChange={() => {
                            searchparams.set("key", "34");
                        }} className="border rounded-lg p-1 border-[#9e9e9e]" name="Listing Type" id="Listing Type">
                            <option value="All">All</option>
                            <option value="portfolio_sample">portfolio_sample</option>
                            <option value="ready_to_ship">ready_to_ship</option>
                        </select>
                    </label>

                    <label className="flex flex-col gap-1" htmlFor="Location/City">
                        <span className="font-semibold">Location/City</span>
                        <select onChange={() => {
                            searchparams.set("isyou", "true")
                        }} className="border rounded-lg p-1 border-[#9e9e9e]" name="Location/City" id="Location/City">
                            <option value="All">Any</option>
                            <option value="portfolio_sample">Ratangarh</option>
                            <option value="ready_to_ship">Near Jaipur</option>
                        </select>
                    </label>

                    <label className="flex flex-col gap-1" htmlFor="Availability">
                        <span className="font-semibold">Availability</span>
                        <select className="border rounded-lg p-1 border-[#9e9e9e]" name="Availability" id="Availability">
                            <option value="All">All</option>
                            <option value="openToCom">Open to commision</option>
                            <option value="notOpen">Not open to commision</option>
                        </select>
                    </label>
                </div>
                <label className="w-full bg-[#f5f5f5] md:max-w-120 border border-[#ddd] px-5 items-center rounded-2xl flex gap-2" htmlFor="artInput">
                    <span>🔍</span>
                    <input className="p-2 w-full focus:outline-0" placeholder="Search artist,artwork..." type="text" name="artInput" id="artInput" />
                </label>
                <h1 className="text-2xl text-[#710014] font-['Mozilla_Headline',sans-serif] font-semibold w-full text-center">Discover Artworks,artists by Filters & search.</h1>
            </div>
        </>
    )
}

export default DiscoverArt
