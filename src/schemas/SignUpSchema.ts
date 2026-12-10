import { calculateAge } from "../helpers/date";
import * as zod from "zod";

export const schema = zod.object({
  name: zod
  .string()
  .nonempty("Name is required")
  .min(2 , "Name must be at least 2 characters")
  .max(20 , "Name must be at most 20 characters"),
  email: zod.string().nonempty("Email is required").
  regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ , "Enter a valid email"),
  dateOfBirth: zod.string().nonempty("Date Of Birth is required").refine( (date) => {
    const age = calculateAge(date)
    return age >=18 
  } , "Age must be at least 18 years" ),
  gender: zod.string().nonempty("Gender is required").
  regex(/^(male|female)$/, "Gender must be male or female"),
  password: zod.string().nonempty("Password is required").
  regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/ ,
  "Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character."),
  rePassword: zod.string().nonempty("Confirm Password is required"),
}).refine( (data) => {
  return data.password == data.rePassword 
  
},
{ path:["rePassword"] , message : "passwords dont match"} ,)