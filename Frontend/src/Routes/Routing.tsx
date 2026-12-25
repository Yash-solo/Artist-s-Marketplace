import { Routes, Route } from "react-router-dom"
import BuyerDetails from "../Pages/Buyer/BuyerDetails.tsx"
import SellerDetails from "../Pages/Seller/SellerDetails.tsx"
import Home from "../Pages/Home/Home.tsx"
import ArtistProfile from "../Pages/AritstProfile/ArtistProfile.tsx"
import ArtistDashboard from "../Pages/Deshboard/ArtistDesh.tsx"
import SignIn from "../Pages/Signin.tsx"
import Signup from "../Pages/Signup.tsx"
import DiscoverArt from "../Pages/DiscoverArt/DiscoverArt.tsx"
import CreateCustom from "../Pages/CreateOrder/CreateCustom.tsx"
import RefNOption from "../Pages/CreateOrder/RefNOption.tsx"
import CustomBudget from "../Pages/CreateOrder/CustomBudget.tsx"
import SuggestArtist from "../Pages/CreateOrder/SuggestArtist.tsx"
import Chat from "../Pages/Chats/Chat.tsx"
const Routing = () => {

    return (
        <Routes>
            <Route path="/BuyerDetails" element={<BuyerDetails />} />
            <Route path="/Login/SellerDetails" element={<SellerDetails />} />
            <Route path="/" element={<Home />} />
            <Route path="/Profile" element={<ArtistProfile />} />
            <Route path="/Deshboard" element={<ArtistDashboard />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/ArtDiscover" element={<DiscoverArt />} />
            <Route path="/GetCustomArt" element={<CreateCustom />} />
            <Route path="/GetRefNOption" element={<RefNOption />} />
            <Route path="/GetCustomBudget" element={<CustomBudget />} />
            <Route path="/SuggestArtist" element={<SuggestArtist />} />
            <Route path="/inbox/chat" element={<Chat />} />
        </Routes>
    )
}

export default Routing
