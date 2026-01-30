import React, { useEffect } from "react";
import AppContext from "./AppContext";
import axios from 'axios';
import { useState } from "react";
const AppState = (props) => {
  const data = 10;
  const url = "http://localhost:1000/api/user";
  const [alluser,setAllUsers] = useState();


  useEffect(() => {
    const allUser = async() =>{
      const api = await axios.get(`${url}/allUser`,{
        headers:{
          "Content-Type" : "Application/json",
        },
        withCredentials:true,
      })
      setAllUsers(api.data.users)
    }; 
    //call all Users
      allUser();
  },[])

  // user Register
  const register = async(name,email,password) =>{
      const api = await axios.post(`${url}/register`,{name,email,password},{
        headers:{
          "Content-Type" : "Application/json",
        },
        withCredentials:true,
      })
        alert(api.data.message);
        return api.data;
       console.log("User Register ",api);
    }; 
   
    
  // user Register
  const login = async(email,password) =>{
      const api = await axios.post(`${url}/login`,{email,password},{
        headers:{
          "Content-Type" : "Application/json",
        },
        withCredentials:true,
      })
        alert(api.data.message);
        return api.data;
    };
  return (
    <AppContext.Provider value={{register,alluser,login}}>{props.children}</AppContext.Provider>
  );
};

export default AppState;
