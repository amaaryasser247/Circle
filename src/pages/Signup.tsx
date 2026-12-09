import { Input, Select, SelectItem , Button, addToast    } from "@heroui/react";
import { useState } from "react";
import { EyeFilledIcon } from "../components/icons/EyeFilledIcon";
import { EyeSlashFilledIcon } from "../components/icons/EyeSlashFilledIcon";
import { useForm  } from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod"
import {schema} from "../schemas/SignUpSchema"

import axios from "axios";
import { useNavigate } from "react-router-dom";

const baseUrl = import.meta.env.VITE_BASE_URL || "https://route-posts.routemisr.com";

export default function Signup() {

 
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => setIsVisible(!isVisible);
  const [isConfirmVisible, setIsConfirmVisible] = useState(false);
  const toggleConfirmVisibility = () => setIsConfirmVisible(!isConfirmVisible);
  const [isloading, setIsloading] = useState(false)

  

  const navigate = useNavigate()

  const { handleSubmit, register , formState :{errors} } = useForm({
  
  resolver: zodResolver(schema)
});


function handleSignUp(data: any) {
  setIsloading(true)
  axios.post(`${baseUrl}/users/signup`, data)
  .then((res) => {
  
   addToast({
              title: "Success",
              description: <p className="capitalize">{res.data.message}</p> ,
              color: "success",
            })
            navigate("/auth/signin")
    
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
      <h1 className="text-center font-bold text-3xl">Signup</h1>

     <form onSubmit={handleSubmit(handleSignUp)} className="grid gap-6">
       <Input
        label="Name"
         placeholder="ex.amaar"
          labelPlacement="outside-top"
          classNames={{
            label:"text-white",
          }}
          type="text"
          isRequired
          validationBehavior = "aria" 

          {...register("name")}
          isInvalid ={!!errors.name?.message}
          errorMessage ={errors.name?.message}
          />
       <Input
        label="Email"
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
        label="Date Of Birth"
          labelPlacement="outside-top"
          classNames={{
            label:"text-white",
          }}
          type="date"
          isRequired
          validationBehavior = "aria" 

          {...register("dateOfBirth")}
           isInvalid ={!!errors.dateOfBirth?.message}
          errorMessage ={errors.dateOfBirth?.message}
          />

       <Select  label="gender"
        labelPlacement="outside-top"
        placeholder="select a gender"
         classNames={{
            label:"text-white",
            
          }} 
          isRequired
          validationBehavior = "aria" 
          {...register("gender")}
          isInvalid ={!!errors.gender?.message}
          errorMessage ={errors.gender?.message}
          >
            
     <SelectItem key={"male"}>Male</SelectItem>
     <SelectItem key={"female"}>Female</SelectItem>
      </Select>

          <Input
        label="Password"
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
                      <Input
        label="confirm Password"
        placeholder="********"
          labelPlacement="outside-top"
          classNames={{
            label:"text-white",
          }}
          type={isConfirmVisible ? "text" : "password"}
          isRequired
          validationBehavior = "aria" 
          endContent={
        <button
          aria-label="toggle password visibility"
          className="focus:outline-solid outline-transparent"
          type="button"
          onClick={toggleConfirmVisibility}
        >
          {isConfirmVisible ? (
            <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
          ) : (
            <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
          )}
        </button>
          }
          {...register("rePassword")}
           isInvalid ={!!errors.rePassword?.message}
          errorMessage ={errors.rePassword?.message}
          />
        
          <Button isLoading={isloading} type ="submit"
           color="primary">
            Signup</Button>
     </form>
         
    </div>
    
  );
}
