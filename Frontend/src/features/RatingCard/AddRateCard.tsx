
interface propsData {
    isRateCard: boolean,
    setRateCard: (val: boolean) => void,
    handleCreateRateCard: () => void,
    handleCardDetailsChanges: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void,
}
const AddRateCard = (props: propsData) => {
    return (
        <>
            <div className="fixed top-0 left-0 h-full w-full flex md:ml-25  items-center justify-center bg-[rgba(0,0,0,0.5)] z-10">
                <div className="relative pt-12 pb-12 p-3 md:max-w-120 w-[90%] bg-[#f5f5f5] flex flex-col gap-2 md:grid md:grid-cols-2 rounded-2xl">
                    <button onClick={() => {
                        props.setRateCard(!props.isRateCard);
                    }} className="cursor-pointer z-11 absolute top-2 left-2">
                        <img className="h-5 w-5 " src="/src/assets/back.png" alt="" />
                    </button>
                    <h1 className="text-center absolute w-full mb-5 font-bold">Create Your Rate Card</h1>
                    <label htmlFor="Title" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">Title</span>
                        <input name="title" onChange={props.handleCardDetailsChanges} required className="p-1 focus:outline-0 border border-[#ddd] rounded-[5px]" type="text" placeholder="Add Title" />
                    </label>
                    <label htmlFor="category" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">category</span>
                        <select name="category" defaultValue={""} onChange={props.handleCardDetailsChanges} required className="p-1 border border-[#ddd] rounded-lg cursor-pointer" id="category">
                            <option value="Pencil Sketch">Pencil Sketch</option>
                            <option value="Water color">Water color</option>
                            <option value="Digital Art">Digital Art</option>
                            <option value="Charcoal">Charcoal</option>
                            <option value="Oil Painting">Oil Painting</option>
                        </select>
                    </label>
                    <label htmlFor="Pagesize" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">PageSize</span>
                        <select name="pageSize" defaultValue={"A4 (8.3 x 11.7 in)"} onChange={props.handleCardDetailsChanges} required className="p-1 border border-[#ddd] rounded-lg cursor-pointer" id="pagesize">
                            <option className="cursor-pointer" value="A4 (8.3 x 11.7 in)">A4 (8.3 x 11.7 in)</option>
                            <option className="cursor-pointer" value="A3 (11.7 x 16.5 in)">A3 (11.7 x 16.5 in)</option>
                            <option className="cursor-pointer" value="A4">A4</option>
                            <option className="cursor-pointer" value="A3">A3</option>
                            <option className="cursor-pointer" value="A1">A1</option>
                        </select>
                    </label>
                    <label htmlFor="Delivary days" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">Delivary days</span>
                        <input name="delivaryDays" onChange={props.handleCardDetailsChanges} required className="p-1 focus:outline-0 border border-[#ddd] rounded-[5px]" type="number" placeholder="Add Delivary Days" />
                    </label>
                    <label htmlFor="face" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">Face</span>
                        <input name="face" onChange={props.handleCardDetailsChanges} required className="p-1 focus:outline-0 border border-[#ddd] rounded-[5px]" type="text" placeholder="ex:- signle face" />
                    </label>
                    <label htmlFor="Price" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">Price</span>
                        <input name="price" onChange={props.handleCardDetailsChanges} required className="p-1 focus:outline-0 border border-[#ddd] rounded-[5px]" type="number" placeholder="Add price" />
                    </label>
                    <label htmlFor="currency" className="flex flex-col gap-2 mb-2">
                        <span className="font-semibold">Currency</span>
                        <select name="currency" onChange={props.handleCardDetailsChanges} required className="p-1 border border-[#ddd] rounded-lg cursor-pointer" id="currency">
                            <option className="cursor-pointer" value="INR">INR</option>
                            <option className="cursor-pointer" value="USD">USD</option>
                        </select>
                    </label>

                    <button type="button" onClick={props.handleCreateRateCard} className="p-2 cursor-pointer bg-red-500 absolute bottom-2 right-2 text-white rounded-[10px]">Create Card</button>
                </div>

            </div>
        </>
    )
}

export default AddRateCard
