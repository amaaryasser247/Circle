import { useContext, type ReactNode } from "react"
import { Navigate } from "react-router-dom"
import { authContext } from "../contexts/authContext"


type GuestRoutesProps = {
    children : ReactNode
}

export default function GuestRoutes({children} : GuestRoutesProps) {

  const { isAuthenticated } = useContext(authContext)
  

  return isAuthenticated ?(
 <Navigate to ={"/"} />
  ): (
    children 
  )
    
}


