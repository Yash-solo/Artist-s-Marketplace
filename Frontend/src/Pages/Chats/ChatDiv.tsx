

const ChatDiv = () => {
    return (
        <div className="w-full cursor-pointer p-5 hover:bg-gray-100 rounded-xl border-t border-t-[#ddd] px-5 flex gap-3 items-center">
            <img className="h-11 w-11 rounded-[50%]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS-cWunNPpQLtjKdslyNaqoiQA7yvI7NdfSrcDpGH9oA&s" alt="" />
            <div className="flex flex-col gap-1">
                <h1 className="text-xl ">Yashraj_02</h1>
                <p className="text-sm">This is why we have quarelled</p>
            </div>
        </div>
    )
}

export default ChatDiv
