import { useState } from "react"
import CardsideBar from "./CardsideBar";

interface propsData {
    DelivaryDays: number,
    PageSize: string,
    category: string,
    currency: string,
    price: number,
    title: string,
}
const InnerRateCard = (props: propsData) => {
    //understand select
    const [isSelect, setSelect] = useState<boolean>(false);

    //handleselect
    const handleSelect = () => {
        setSelect(!isSelect);
    }

    return (
        <>
            <div
                className="relative bg-white pt-8 shrink-0 p-4 rounded-xl border border-stone-200 flex flex-col justify-between hover:border-amber-500 transition"
            >
                <div>
                    <div className="flex justify-between items-center">
                        <span className="font-bold text-stone-900">{props.PageSize}</span>
                        <span className="font-bold text-amber-700 text-lg">{props.price} {props.currency}</span>
                    </div>
                    <p className="text-xs text-stone-600 mt-1">{props.title}</p>
                    <p className="text-xs text-stone-600 mt-1">{props.category}</p>

                </div>
                <div className="mt-4 pt-2 border-t border-stone-100 flex justify-between items-center">
                    <span className="text-xs text-stone-500">⏱️ {props.DelivaryDays} Days</span>
                    <button className="text-xs font-semibold text-amber-700 hover:underline">
                        Select & Book →
                    </button>
                </div>
                <button onClick={handleSelect} className="h-5 cursor-pointer font-bold w-5 absolute top-0 right-2">:</button>

                {/* Card Side Bar */}
                {isSelect ? <CardsideBar title={props.title} isSelect={isSelect} setSelect={setSelect} /> : ""}
            </div>
        </>
    )
}

export default InnerRateCard
