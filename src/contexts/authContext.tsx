
import axios from "axios";
import { createContext , useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

const baseUrl = import.meta.env.VITE_BASE_URL || "https://route-posts.routemisr.com";


type AuthContextProviderProps ={
    children : ReactNode
}

type AuthContextType = {
    
    isAuthenticated: boolean;
    setIsAuthenticated: Dispatch<SetStateAction<boolean>>;
    user: any;
    getUserProfile: () => void;

}


export const authContext = createContext<AuthContextType>({
    isAuthenticated: false,
    setIsAuthenticated: () => {},
    user: null,
    getUserProfile: () => {}
})


export default function AuthContextProvider({children}: AuthContextProviderProps){

    const [isAuthenticated, setIsAuthenticated] = useState(
        !!localStorage.getItem("token"));

    const [user, setUser] = useState<any>(null);

        function getUserProfile(){
            axios.get(`${baseUrl}/users/profile-data` ,{
                headers:{
                    token:localStorage.getItem("token"),
                }
            }).then((res) =>{
                setUser(res.data.data.user);
                
            }).catch((err) =>{

                if(err.response && err.response.status === 401 ){
                    localStorage.removeItem("token")
                    setIsAuthenticated(false)
                }

                console.log(err);
                
            }).finally(()=>{

            })
        }

         useEffect(()=>{
            if(localStorage.getItem("token")){
                getUserProfile()
            }
        } , [isAuthenticated])

    return <authContext.Provider value={{isAuthenticated, setIsAuthenticated, user, getUserProfile}}>
        {children}
    </authContext.Provider>
}
