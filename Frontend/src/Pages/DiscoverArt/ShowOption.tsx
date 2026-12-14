
interface propsData {
    SearchArtName: string,
}
const ShowOption = (props: propsData) => {

    const handleSearchClick = () => {
        alert(props.SearchArtName)
    }
    return (
        <>
            <label onClick={handleSearchClick} className="flex border-b border-b-[#ddd] p-1 items-center justify-between" htmlFor="openSearch">
                <span className="cursor-pointer w-full">{props.SearchArtName}</span>
            </label>
        </>
    )
}

export default ShowOption
