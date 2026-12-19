import './App.css'
import Routing from './Routes/Routing'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './Componants/Navbar'
import { useEffect, useState } from 'react'

interface userData {
  name: string,
  role: string,
  avtar: string
}
function App() {
  const [isloader, setIsLoader] = useState(false);
  const [navUserData, setuserData] = useState<userData | null>(null);
  const [islogin, setlogin] = useState<boolean>(false);



  useEffect(() => {
    async function userLogin() {
      setIsLoader(true);
      try {
        const response = await fetch("http://localhost:3000/Profile", {
          method: "GET",
          credentials: "include"
        });

        if (response.ok) {
          const data = await response.json();
          if (data.user.role === "buyer" || data.user.role === "artist") {
            setlogin(true);
            setuserData({ name: data.user.name, role: data.user.role, avtar: data.user.avatar });

          }
        } else {
          if (response.status === 401) {
            setlogin(false);
          }
        }
        setIsLoader(false);

      } catch (err: unknown) {

        if (err instanceof Error) {
          console.log(err.message);
        } else {
          console.log(err)
        }
        setIsLoader(false);
      }

    }
    userLogin();
  }, [islogin])


  const loader = (
    <>
      <div className='w-full h-screen z-1000 fixed flex items-center justify-center bg-[rgba(255,255,255,0.3)] backdrop-blur-[20px]'>
        <div className='h-9 rotateloader w-9 border border-l-3 rounded-[50%] border-t-[#a6a6a6] border-r-[#9a9a9a] border-collapse]'></div>
      </div>
    </>
  )

  return (
    <>
      <div className='flex md:flex-row flex-col'>
        {isloader ? loader : ""}
        <BrowserRouter>
          <Navbar role={navUserData !== null ? navUserData.role : "guest"} islogin={islogin} name={navUserData !== null ? navUserData.name : null} avtar={navUserData !== null ? navUserData.avtar : null} />
          <Routing />
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
