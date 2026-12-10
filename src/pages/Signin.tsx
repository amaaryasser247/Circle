import { Input , Button, addToast    } from "@heroui/react";
import { useContext, useState } from "react";
import { EyeFilledIcon } from "../components/icons/EyeFilledIcon";
import { EyeSlashFilledIcon } from "../components/icons/EyeSlashFilledIcon";
import { useForm  } from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod"
import {schema} from "../schemas/signinSchema"

import axios from "axios";
import { authContext } from "../contexts/authContext";
import { LanguageContext } from "../contexts/LanguageContext";

const baseUrl = import.meta.env.VITE_BASE_URL || "https://route-posts.routemisr.com";

export default function Signin() {
  const { t } = useContext(LanguageContext);

 
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);
  const [isloading, setIsloading] = useState(false)



  const { setIsAuthenticated } = useContext(authContext)


  const { handleSubmit, register , formState :{errors} } = useForm({
  
  resolver: zodResolver(schema)
});





function handleSignIn(data: any) {
  setIsloading(true)
  axios.post(`${baseUrl}/users/signin`, data)
  .then((res) => {
 
   addToast({
              title: "Success",
              description: <p className="capitalize">{res.data.message}</p> ,
              color: "success",
            })
            localStorage.setItem("token" , res.data.data.token)
            // Navigate("/")
            setIsAuthenticated(true)
    
  })
  .catch((err) =>{
    if(err.response)
    {
      
      addToast({
              title: "Error",
              description: <p className="capitalize">{err.response.data.message}</p>,
              color: "danger",
            })
    }else{
      
      addToast({
              title: "Error",
              description: <p className="capitalize">{err.message}</p>,
              color: "danger",
            })
    }
    
  })
  .finally(()=>{
    setIsloading(false)
  })
}

  return (
    <div className="grid gap-6">
      <h1 className="text-center font-bold text-3xl">{t("signInTitle")}</h1>

     <form onSubmit={handleSubmit(handleSignIn)} className="grid gap-6">
      
       <Input
        label={t("email")}
         placeholder="amaar@gmail.com"
          labelPlacement="outside-top"
          classNames={{
            label:"text-white",
          }}
          type="email"
          isRequired
          validationBehavior = "aria" 

           {...register("email")}
           isInvalid ={!!errors.email?.message}
          errorMessage ={errors.email?.message}
          />

          <Input
        label={t("password")}
        placeholder="********"
          labelPlacement="outside-top"
          classNames={{
            label:"text-white",
          }}
          type={isVisible ? "text" : "password"}
          isRequired
          validationBehavior = "aria" 
          endContent={
        <button
          aria-label="toggle password visibility"
          className="focus:outline-solid outline-transparent"
          type="button"
          onClick={toggleVisibility}
        >
          {isVisible ? (
            <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
          ) : (
            <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
          )}
        </button>
          }
          {...register("password")}
          isInvalid ={!!errors.password?.message}
          errorMessage ={errors.password?.message}
          />   
          <Button isLoading={isloading} type ="submit"
           color="primary">
            {t("signInTitle")}</Button>
     </form>
         
    </div>
    
  );
}
