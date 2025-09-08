import React,{useState,createContext} from 'react'

export const ModeContext = createContext()

const ThemeProvider=({children})=>{
    const[mode,setMode]=useState('light')
    const[theme,setTheme]=useState({})

    const toggleMode=()=>{
        setMode(mode==='light'?'dark':'light')
    }

    const toggleTheme=()=>{
        if(mode==='light'){
            setTheme({...theme,background:'#fff',color:'#000'})
        }
        else{
            setTheme({...theme,background:primary,color:primary})
        }
    }

    return(
        <ModeContext.Provider value={{mode,toggleMode,toggleTheme}}>
            {children}
        </ModeContext.Provider>
    )
}

export default ThemeProvider
  