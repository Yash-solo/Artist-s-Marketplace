import { useNavigate } from "react-router-dom"

interface propsData {
    setLogOut: (val: boolean) => void,
    isLogOut: boolean,
    role: string,
}
const SureLogOut = (props: propsData) => {
    const navigate = useNavigate();//use navigate hook for going to home section after log out
    //handle sure log out btn 
    const handleLogOut = async () => {
        const response = await fetch("http://localhost:3000/Logout", {
            method: "GET",
            credentials: "include",
        });
        if (response.ok) {
            const data = await response.json();
            alert(data.message);
            navigate("/");//navigate to home page
            window.location.reload();//reload the page
        }
    }
    return (
        <>
            <div className=" z-1000 h-full w-full absolute top-0 flex items-center justify-around bg-[rgba(0,0,0,0.5)] backdrop-blur-[5px]">
                <div className="p-3 popup bg-white transform transition-all duration-150 ease-in hover:rounded-2xl hover:border hover:border-[#a0a0a0] lg:max-w-240">
                    <div className="flex flex-col gap-2">
                        <div>
                            <img className="h-5 w-5" src="/src/assets/logout.png" alt="" />
                            <h1 className="text-red-500" >Log out</h1>
                        </div>
                        <p>Are you sure to log out from your {props.role} account?</p>
                        <div className="flex items-center gap-3 w-full justify-end">
                            <button onClick={() => {
                                props.setLogOut(!props.isLogOut);
                            }} className="px-2 p-1 bg-gray-300 cursor-pointer border border-[#ddd] rounded-[5px]">cancel</button>
                            <button onClick={handleLogOut} className="px-2 p-1 bg-red-300 border cursor-pointer border-[#ffaeae] rounded-[5px]">Sure</button>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default SureLogOut
