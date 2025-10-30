import { createContext, useContext } from "react";


const UserContext = createContext ();

export const UserProvider =({children}) =>{
  const user = {
    firstName : "Gladys",
    lastName : "Mathilda",
    age: 27,
    location: "Ikeja",
  };
    
return (
  <UserContext.Provider value={{user}}>
    {children}
  </UserContext.Provider>
);
};
export const useUser =() => useContext(UserContext);
  
