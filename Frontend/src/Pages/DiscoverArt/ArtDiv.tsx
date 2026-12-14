
interface artdata {
    title: string,
    description: string,
    imageUrl: string,
    proofUrl: string,
    category: string,
    size: string,
    listingType: string,
    Currency: string,
    price: number,
    isSold: boolean,

}
interface propsData {
    artworks: artdata,
}
const ArtDiv = (props: propsData) => {
    return (
        <div title={props.artworks.title} className="max-h-100 max-w-90 border border-[#868686]  bg-amber-400">
            <img className="h-full w-full bg-cover" src={props.artworks.imageUrl} alt={props.artworks.title} />
        </div>
    )
}

export default ArtDiv
