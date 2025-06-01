import React from 'react'
import { createContext } from "react";
import { Modern, photographer } from '../assets/assets';
// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext()

const AppContextProvider =(props)=>{

  const currencySymbol='$'

  const value ={
    Modern,
    photographer,
    currencySymbol
  }

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};
export default AppContextProvider;
