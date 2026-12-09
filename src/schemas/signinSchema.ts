
import * as zod from "zod";
export const schema = zod.object({
 
  email: zod
  .string()
  .nonempty("Email is required").
  regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ , "Enter a valid email"),

  password: zod
  .string()
  .nonempty("Password is required").
  regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/ ,
  "Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character."),
})