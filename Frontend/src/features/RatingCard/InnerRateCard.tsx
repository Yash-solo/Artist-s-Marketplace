
interface propsData {
    DelivaryDays: number,
    PageSize: string,
    currency: string,
    price: number,
    title: string,
}
const InnerRateCard = (props: propsData) => {
    return (

        <div
            className="bg-white shrink-0 p-4 rounded-xl border border-stone-200 flex flex-col justify-between hover:border-amber-500 transition"
        >
            <div>
                <div className="flex justify-between items-center">
                    <span className="font-bold text-stone-900">{props.PageSize}</span>
                    <span className="font-bold text-amber-700 text-lg">{props.price} {props.currency}</span>
                </div>
                <p className="text-xs text-stone-600 mt-1">{props.title}</p>
            </div>
            <div className="mt-4 pt-2 border-t border-stone-100 flex justify-between items-center">
                <span className="text-xs text-stone-500">⏱️ {props.DelivaryDays} Days</span>
                <button className="text-xs font-semibold text-amber-700 hover:underline">
                    Select & Book →
                </button>
            </div>
        </div>
    )
}

export default InnerRateCard
