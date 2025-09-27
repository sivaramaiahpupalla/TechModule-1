import React,{useContext} from 'react'
import { AppContext } from '../UseContext/createContext';

const FooterComponent = () => {
    const phone = useContext(AppContext)
  return (
    <div>
        <h1>FooterComponent</h1>
        <h3>phone:{phone}</h3>
    </div>
  )
}

export default FooterComponent;