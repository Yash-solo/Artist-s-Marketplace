
interface propsData {
    title: string,
    isSelect: boolean,
    setSelect: (val: boolean) => void,
}

const CardsideBar = (props: propsData) => {

    const handleDelete = async () => {
        //send request to server to delete the ratecard
        const sendDeleteResponse = await fetch("http://localhost:3000/DeleteRateCard", {
            method: "POST",
            headers: { "Content-type": "application/json" },
            credentials: "include",//add credencials so server verify token
            body: JSON.stringify({ title: props.title }),//send title to server
        })
        //get response by server
        if (sendDeleteResponse) {
            const delResponseData = await sendDeleteResponse.json();//convert in json response

            if (delResponseData.success) {
                alert(delResponseData.message);//alert with message
                props.setSelect(!props.isSelect);//hide the section 
            }
        }
    }
    return (
        <>
            <div className="absolute bg-white flex flex-col gap-1 rounded-2xl top-0 right-10 z-1000 p-3 border border-[#ddd]">
                <button onClick={handleDelete} className="cursor-pointer p-1 rounded-[5px] hover:bg-[#ddd]">Delete Card</button>
                <button className="cursor-pointer p-1 rounded-[5px] hover:bg-[#ddd]">Change Color</button>
                <button className="cursor-pointer p-1 rounded-[5px] hover:bg-[#ddd]">Edit card</button>
            </div>
        </>
    )
}

export default CardsideBar
