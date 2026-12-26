import {io} from "socket.io-client";

const backendURL = import.meta.env.BACKEND_URL || "http://localhost:3000"

export const socket = io(backendURL,{
    autoConnect:true
})