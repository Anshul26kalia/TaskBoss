import React, { Children, createContext, useEffect, useState } from 'react'
import { GetLocalStorge, SetLocalStorge } from '../utilis/localStorge';
export const AuthContext = createContext();

const AuthProvider = ({children}) => {
  const [userData, setUserData] = useState(null)
  useEffect(()=>{
    SetLocalStorge();
  const {employee}=  GetLocalStorge();
  setUserData(employee);
   
  },[])
  return (
    <div>
      <AuthContext.Provider  value={[userData, setUserData]}>
        {children}
        </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider
