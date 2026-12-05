import { useRef, useState } from "react"
interface evidenceFile {
    handleBtnClick: (ref: React.RefObject<HTMLInputElement | null>) => null | void,
    handleFileChanges: (e: React.ChangeEvent<HTMLInputElement | null>, setpreview: React.Dispatch<React.SetStateAction<string | null>>) => void,
}

const Evidence = (props: evidenceFile) => {
    const ref2 = useRef<HTMLInputElement>(null);
    const [preview2, setpreview2] = useState<string | null>(null);
    return (
        <>
            <div className="animationSize p-5 px-5 md:px-20 md:p-5 flex flex-col gap-2 md:gap-9 items-center justify-center">
                <img className=" rounded-2xl max-h-50 md:max-h-70 w-auto" src={preview2 !== null ? preview2 : "/src/assets/evidence.png"} alt="post image" />
                <input ref={ref2} multiple onChange={(e: React.ChangeEvent<HTMLInputElement>) => props.handleFileChanges(e, setpreview2)} type="file" id="fileInput" style={{ display: "none" }} />
                <button onClick={() => props.handleBtnClick(ref2)} className="p-2 transition-all duration-100 transform bg-[#8f1e1e] cursor-pointer text-white md:text-lg text-sm hover:-translate-y-0.5 rounded-lg">Get from Computer</button>
            </div>
        </>
    )
}

export default Evidence
