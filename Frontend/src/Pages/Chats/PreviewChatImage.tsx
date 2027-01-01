import { RxCross2 } from "react-icons/rx";
import { MdOutlineFileDownload } from "react-icons/md";
import { useEffect, useState } from "react";
interface propsData {
    imageURL: string,
    setPreview: (val: boolean) => void,
    imageName: string,
}
const PreviewChatImage = (props: propsData) => {
    const [downloadUrl, setDownloadUrl] = useState<string>();

    const imageCard = (imageName: string, imageURL: string) => {
        setDownloadUrl(imageURL.replace("/upload", `/upload/fl_attachment:${((imageName || "artwork").replace(/\.[^/.]+$/, "")).replace(/[^a-zA-Z0-9_-]/g, "_")}/`));
    }

    useEffect(() => {
        const changeURL = () => {
            imageCard(props.imageName, props.imageURL);
        }
        changeURL();
    }, [props.imageName, props.imageURL])

    return (
        <div className="fixed w-full top-0 left-0 z-1000 flex items-center justify-center h-screen bg-[rgba(0,0,0,0.5)] backdrop-blur-[10px]">
            <div className="flex items-center p-2 gap-3 fixed top-5 right-5">
                <a href={downloadUrl}>
                    <MdOutlineFileDownload className="text-white cursor-pointer p-2 h-12 w-12" />
                </a>
                <RxCross2 onClick={() => {
                    props.setPreview(false);
                }} className="text-white cursor-pointer p-2 h-10 w-10" />
            </div>
            <img className="max-w-[95%] rounded-[10px]" src={props.imageURL} alt={props.imageName} />
        </div>
    )
}

export default PreviewChatImage
