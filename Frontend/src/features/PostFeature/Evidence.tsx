import { useRef, type Dispatch, type SetStateAction } from "react"
import { RiShieldCheckFill } from "react-icons/ri";
interface evidenceFile {
    preview: string | null;
    setpreview: Dispatch<SetStateAction<string | null>>;
    handleBtnClick: (ref: React.RefObject<HTMLInputElement | null>) => null | void,
    handleFileChanges: (e: React.ChangeEvent<HTMLInputElement | null>, setpreview: React.Dispatch<React.SetStateAction<string | null>>) => void,
}

const Evidence = (props: evidenceFile) => {
    const ref2 = useRef<HTMLInputElement>(null);

    return (
        <>
            <div className="animationSize p-5 px-5 md:px-20 md:p-5 flex flex-col gap-2 md:gap-9 items-center justify-center">
                <h1 className="text-xl text-[#ebebeb]">Select Proof Image</h1>
                {props.preview ? <>
                    <img className="h-50 w-auto md:h-70" src={props.preview} /></> : <>
                    <RiShieldCheckFill className=" rounded-2xl text-[#adadad]  h-50 md:max-h-70 w-auto" />
                </>}

                <input ref={ref2} multiple onChange={(e: React.ChangeEvent<HTMLInputElement>) => props.handleFileChanges(e, props.setpreview)} type="file" id="fileInput" style={{ display: "none" }} />
                <button onClick={() => props.handleBtnClick(ref2)} className="p-2 transition-all duration-100 transform bg-amber-700 cursor-pointer text-white md:text-lg text-sm hover:-translate-y-0.5 rounded-lg">Get from Computer</button>
            </div>
        </>
    )
}

export default Evidence
