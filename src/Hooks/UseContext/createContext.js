import { createContext } from 'react'

export const AppContext = createContext();

export const ContextProvider = (props)=>{
    const phone = "+123456789"
    return(
        <AppContext.Provider value={phone}>
            {props.children}
        </AppContext.Provider>
    )
}