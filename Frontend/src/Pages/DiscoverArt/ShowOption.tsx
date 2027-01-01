import ShowDifferArt from "./ShowDifferArt";
interface propsData {
    SearchArtName: string,
}
const ShowOption = (props: propsData) => {

    return (
        <>

            <ShowDifferArt artname={props.SearchArtName} />
        </>
    )
}

export default ShowOption
