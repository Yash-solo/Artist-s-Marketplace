
import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ShowOption from "./ShowOption";
import { nanoid } from "nanoid";
import ShowArtist from "./ShowArtist";

interface userDataType {
    Id: string,
    name: string,
    username: string,
    avatar: string,
}
const DiscoverArt = () => {
    const [searchparams] = useSearchParams();
    const [SearchArtName, setArtNameList] = useState<string[] | null>();
    const [SearchUserList, setUserList] = useState<userDataType[]>([]);

    const debounce = <Args extends unknown[], Return>(fn: (...args: Args) => Return, delay: number) => {
        let timer: ReturnType<typeof setTimeout>;
        return (...args: Args) => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                fn(...args);//exicute the program
            }, delay)
        }
    }


    async function fn() {
        //make url with given params
        const url = `http://localhost:3000/QueryRes?${searchparams.toString()}`;
        const response = await fetch(url);

        if (response) {
            // const data = await response.json();
            const data = await response.json();
            //if you find data then assign else say no user found
            if (data.success) {
                const ArtworksData = data.Artworks;
                const artistData = data.Artists;
                //set values 

                setArtNameList([...new Set(ArtworksData)] as string[]);
                setUserList(artistData);

            }

        }

    }

    // understand this code first ;
    const fnref = useRef(fn);
    fnref.current = fn; // 1. हर रेंडर पर बॉक्स में लेटेस्ट fn डालें

    const newReq = useMemo(
        // 2. सीधे fnref.current पास करने की बजाय, एक arrow function के अंदर से कॉल करें
        () => debounce((...args: Parameters<typeof fn>) => fnref.current(...args), 2000),
        [] // अब यहां [fnref] या [] कुछ भी लिखें, warning नहीं आएगी और हमेशा नया fn ही चलेगा
    );

    //Set params if user request...
    const handleRequest = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        searchparams.set(e.target.name, e.target.value);
        newReq();
    };

    //for handling art name so user can search

    const renderArtOptions = SearchArtName?.map((title: string) => {
        return <ShowOption key={nanoid()} SearchArtName={title} />
    })

    //for handling userAccount for render;
    const renderArtists = SearchUserList.map((user) => {
        return <ShowArtist key={nanoid()} userId={user.Id} name={user.name} username={user.username} avatar={user.avatar} />
    })

    //show only if we have data
    const showSearch = (
        <>
            <div className="bg-gray-50 flex flex-col md:max-w-120 gap-3 p-3 px-5 rounded-2xl w-full border border-[#ddd]">
                {renderArtOptions}
                {renderArtists}

            </div>
        </>
    )

    return (
        <>
            <div className="w-full flex-col">
                <div className="p-3 flex flex-col  font-['Mozilla_Headline',sans-serif] bg-[#ffffff] gap-4 items-center  ">

                    <div className="grid rounded-2xl text-[#5a0010] md:p-3 md:grid-cols-6 grid-cols-2 gap-3  border border-[#ddd] bg-[#f5f5f5] p-2 list-none">
                        <label className="flex  flex-col gap-1" htmlFor="Currency">
                            <span className="font-semibold">Currency</span>
                            <select name="Currency" onChange={handleRequest} className="border rounded-lg p-1 border-[#9e9e9e]" id="Currency">
                                <option value="INR">INR</option>
                                <option value="USD">USD</option>
                            </select>
                        </label>
                        <label className="flex flex-col gap-1" htmlFor="Price">
                            <span className="font-semibold">Price</span>
                            <select name="Price" onChange={handleRequest} className="border rounded-lg p-1 border-[#9e9e9e]" id="Price">
                                <option value="Any">Any</option>
                                <option value="Under 1000">Under 1000</option>
                                <option value="Under 2000">Under 2000</option>
                                <option value="Under 4000">Under 4000</option>
                                <option value="Greater 4000">Greater 4000</option>
                            </select>
                        </label>

                        <label className="flex flex-col gap-1" htmlFor="Listing Type">
                            <span className="font-semibold">Listing Type</span>
                            <select name="ListingType" onChange={handleRequest} className="border rounded-lg p-1 border-[#9e9e9e]" id="Listing Type">
                                <option value="All">All</option>
                                <option value="portfolio_sample">portfolio_sample</option>
                                <option value="ready_to_ship">ready_to_ship</option>
                            </select>
                        </label>

                        <label className="flex flex-col gap-1" htmlFor="Location/City">
                            <span className="font-semibold">Location/City</span>
                            <select name="Location" onChange={handleRequest} className="border rounded-lg p-1 border-[#9e9e9e]" id="Location/City">
                                <option value="All">Any</option>
                                <option value="Ratangarh">Ratangarh</option>
                                <option value="Near jaipur">Near Jaipur</option>
                            </select>
                        </label>

                        <label className="flex flex-col gap-1" htmlFor="Availability">
                            <span className="font-semibold">Availability</span>
                            <select name="Availability" onChange={handleRequest} className="border rounded-lg p-1 border-[#9e9e9e]" id="Availability">
                                <option value="All">All</option>
                                <option value="openToCom">Open to commision</option>
                                <option value="notOpen">Not open to commision</option>
                            </select>
                        </label>
                        <label className="flex flex-col gap-1" htmlFor="Category">
                            <span className="font-semibold">Category</span>
                            <select name="Category" onChange={handleRequest} className="border rounded-lg p-1 border-[#9e9e9e]" id="Availability">
                                <option value="All">All</option>
                                <option value="Pencil Sketch">Pencil Sketch</option>
                                <option value="Water color">Water color</option>
                                <option value="Charcoal">Charcoal</option>
                                <option value="Oil Painting">Oil Painting</option>
                                <option value="Digital Art">Digital Art</option>
                            </select>
                        </label>
                    </div>
                    <label className="w-full bg-[#f5f5f5] md:max-w-120 border border-[#ddd] px-5 items-center rounded-2xl flex gap-2" htmlFor="artInput">
                        <span>🔍</span>
                        <input name="query" onChange={handleRequest} className="p-2 w-full focus:outline-0" placeholder="Search artist,artwork..." type="text" id="artInput" />
                    </label>
                </div>

                {/* Show Search */}
                <div className="  px-2 flex items-center justify-around">
                    {SearchUserList.length !== 0 || SearchArtName?.length !== 0 ? showSearch : ""}
                </div>
            </div>

        </>
    )
}

export default DiscoverArt
