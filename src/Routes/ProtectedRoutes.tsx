import { useContext, type ReactNode } from "react"
import { Navigate } from 'react-router-dom';
import { authContext } from "../contexts/authContext";

type ProtectedRoutesProps = {
    children : ReactNode
}

export default function ProtectedRoutes( {children} : ProtectedRoutesProps) {

  const { isAuthenticated } = useContext(authContext)

  return isAuthenticated ? children : <Navigate to ={"/auth/signin"} />

}
