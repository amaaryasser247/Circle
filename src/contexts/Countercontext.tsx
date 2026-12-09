import { createContext, useState, type Dispatch ,type SetStateAction, type ReactNode } from "react";

type CounterContextProviderprops ={
    children : ReactNode
}

type CounterContextType = {
    counter: number;
    setCounter: Dispatch<SetStateAction<number>>;
  };


export const countercontext = createContext<CounterContextType>({
    counter: 0,
    setCounter: () => {},
});



export default function CounterContextProvider({children}:CounterContextProviderprops){

    const [counter, setCounter] = useState<number>(0);

    return <countercontext.Provider value= {{ counter , setCounter}}>
        {children}

    </countercontext.Provider>

}

