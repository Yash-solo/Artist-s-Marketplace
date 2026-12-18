import { Button, Badge, Spinner } from "flowbite-react";
import "./style.css"
import { FaShoppingCart } from "react-icons/fa";
import { BiSolidPurchaseTagAlt } from "react-icons/bi";
const Home = () => {
    return (
        <>


            <div className="flex p-20 flex-wrap gap-2">
                <Button className="cursor-pointer" color="red" onClick={() => {
                    alert("Hello world");
                }}>Click Me</Button>
                {/* With Pill */}
                <Button pill color="green">Click Me2</Button>
                {/* Add gradient via tailwindcss */}
                <Button className="bg-linear-to-r text-white from-blue-500  via-blue-700 to-blue-800 hover:bg-linear-to-br">Click me3</Button>
                <Button className="bg-linear-to-r hover:bg-linear-to-br text-white from-pink-500 via-pink-700 to-pink-800">Click me4</Button>
                {/* Duotone gradient */}
                <Button color="green" className="bg-linear-to-l from-yellow-200 text-[#091d00] to-green-300  focus:ring-pink-400 hover:bg-linear-to-l">Click me5</Button>

                {/* Outline Button */}
                <Button color="blue" className="cursor-pointer" outline>Click me 6</Button>

                {/* Small size by size property */}
                <Button size="sm">Click me7</Button>
                {/* Button with icon in flowbite */}

                <Button className="bg-linear-to-r from-blue-400 via-blue-600 to-blue-800">
                    <FaShoppingCart className="mr-2 h-5 w-5" />
                    Get my Custom
                </Button>
                <Button color="yellow" className="bg-linear-to-r from-yellow-400 via-yellow-400 to-yellow-600">
                    <BiSolidPurchaseTagAlt className="mr-2 h-5 w-5" />
                    Buy Now
                </Button>

                {/* Creating a badge */}
                <Button>
                    Notification
                    <Badge color="purple" className="ml-2  rounded-2xl h-5 w-5">2</Badge>
                </Button>
                {/* Spinner */}
                <Button className="bg-linear-to-br from-gray-400 to-gray-600">
                    <Spinner size="sm" className="mr-2" light></Spinner>
                    loading...
                </Button>

            </div>
        </>
    )
}

export default Home
