import './App.css'
import {HeroUIProvider} from "@heroui/react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout";
import Feed from "./components/Feed"
import Profile from "./pages/Profile";
import AuthLayout from './Layouts/AuthLayout';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import Notfound from './pages/Notfound';
import {ToastProvider} from "@heroui/toast";
import ProtectedRoutes from './Routes/ProtectedRoutes';
import GuestRoutes from './Routes/GuestRoutes';
import CounterContextProvider from './contexts/Countercontext';
import AuthContextProvider from './contexts/authContext';
import ThemeContextProvider from './contexts/ThemeContext';
import LanguageContextProvider from './contexts/LanguageContext';
import PostDetails from './pages/PostDetails';
import UserProfile from './pages/UserProfile';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import {QueryClientProvider , QueryClient} from "@tanstack/react-query"
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

const router = createBrowserRouter([
  {path: '' , element:<MainLayout/>, 
    children:[
  {index: true, element: <ProtectedRoutes> <Feed/> </ProtectedRoutes> },
  {path: 'profile' , element: <ProtectedRoutes><Profile/></ProtectedRoutes> },
  {path: 'profile/:userId' , element: <ProtectedRoutes><UserProfile/></ProtectedRoutes> },
  {path: 'notifications' , element: <ProtectedRoutes><Notifications/></ProtectedRoutes> },
  {path: 'settings' , element: <ProtectedRoutes><Settings/></ProtectedRoutes> },
  {path:":postId", element: <ProtectedRoutes> <PostDetails/> </ProtectedRoutes> },
  {path:'*' , element:<Notfound/>}
  ],
},
{
  path:"auth",
  element:<AuthLayout/>,
  children:[
    {path: 'signin' , element: <GuestRoutes> <Signin/> </GuestRoutes> },
    {path: 'signup' , element: <GuestRoutes> <Signup/> </GuestRoutes> },
  ],
},
])

const queryClient = new QueryClient()

function App() {


  return (
   <>
   <LanguageContextProvider>
   <ThemeContextProvider>
   <QueryClientProvider client={queryClient}>
    <ReactQueryDevtools/>
   <AuthContextProvider>
      <CounterContextProvider>
    <HeroUIProvider>
        <ToastProvider placement='top-center' />
        <RouterProvider router={router}></RouterProvider>
        </HeroUIProvider>
    </CounterContextProvider>
   </AuthContextProvider>
   </QueryClientProvider>
   </ThemeContextProvider>
   </LanguageContextProvider>
      
   </>
     
  )
}

export default App
