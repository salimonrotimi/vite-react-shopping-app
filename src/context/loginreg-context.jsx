import React, { createContext, useState, useEffect, useCallback } from 'react'
import { Navigate } from 'react-router-dom';

// create the LoginRegContext
const LoginRegContext = createContext(null);


// Declare the "LoginRegContextProvider" where the created "LoginRegContext" will be used.
// LOGINREG CONTEXT PROVIDER 
const LoginRegContextProvider = (props) => {
    // Vite environment variable name must start with "VITE_" to use it in the ".env" file.
    // Vite handles ".env" file by default. No need of installing "dotenv" or importing it.
    const viteApiUrl = import.meta.env.VITE_API_URL;

    // LoginReg states
    const [admin, setAdmin] = useState(null);     // "user" is initially set to "null"
  
    // CLEAR LOGINREG STATE to remove stored "admin" details from local storage. Useful for logout.
    const clearLoginRegState = useCallback(()=>{
        localStorage.removeItem('admin');
        setAdmin(null);
    }, []);

  
    // REGISTER
    const register = useCallback(async(formFieldInput) => {
        // using Content-Type "application/json" since server refuses "multipart/form-data" for "FormData".
        // The Content-Type is NOT set by the browser, it MUST be set manually.           
        try {      
          const response = await fetch(`${viteApiUrl}/api/admin/register`, {
            method: "POST", // credentials: 'include', not needed as ADMIN does not use COOKIES
            headers: {
              "Content-Type": "application/json",     // must be set manually to prevent error
            },
            body: JSON.stringify(formFieldInput)
          });
        
          const data = await response.json();
            
          if(!response.ok){
            if(Array.isArray(data.error_message)){
                const arrayError = data.error_message[0];
                alert(arrayError.msg);
                return false; 
            }
            else{
                alert(data.error_message);
                return false;
            }           
          }
              
          if(data.success){
            alert(`${data.message}. Your details are: \n Username: ${data.user.username}, \n Email: ${data.user.email}`);
            return true;           
          }
        }catch(error){
            console.error("Error: ", error)
        } 
    }, [viteApiUrl]);   
    

    // LOGIN
    const login = useCallback(async(formInputData)=> {
        try {
              const response = await fetch(`${viteApiUrl}/api/admin/login`, {
                method: "POST", // credentials: 'include', not needed as ADMIN does not use COOKIES
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(formInputData),
              });
        
              const data = await response.json();
              
              if(!response.ok){
                if(Array.isArray(data.error_message)){
                    const arrayError = data.error_message[0];
                    alert(arrayError.msg);
                    return false; 
                }
                else{
                    alert(data.error_message);
                    return false;
                }           
              }
              
              if(data.success){
                localStorage.setItem('admin', JSON.stringify(data.admin));
                setAdmin(data.admin);  // user is now an object with value. isLoginRegenticated becomes "true"
                alert(`${data.message}. You are signed in as "${data.admin.username}"`);
                return true;
              }
            }catch(error){
                console.error("Error: ", error)
            }    
    }, [viteApiUrl]);


    // LOGOUT
    const logout = useCallback(async()=> {
        try {
            const admin_details = localStorage.getItem("admin");            

            const confirmDialog = window.confirm("Are you sure you want to logout now?")
            
            if(!confirmDialog){
                return;
            }
            
            const response = await fetch(`${viteApiUrl}/api/admin/logout`, {
                method: "POST",  // credentials: 'include', not needed as ADMIN does not use COOKIES
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: admin_details,
            });
    
            const data = await response.json();
            
            if(!response.ok){
                alert(data.error_message)
                return;          
            }
            
            if(data.success){
                alert(data.message);
                clearLoginRegState(); // removes admin from localStorage. setAdmin to "null" making 
                // isAuthenticated to become false..
                return true;
            }
        }catch(error){
            console.error("Error: ", error)
        }    
    }, [clearLoginRegState, viteApiUrl]);

    // CHANGE PASSWORD
    const updatePassword = useCallback(async(formFieldInput) => {
        // using Content-Type "application/json" since server refuses "multipart/form-data" for "FormData".
        // The Content-Type is NOT set by the browser, it MUST be set manually.           
        try {      
          const response = await fetch(`${viteApiUrl}/api/admin/change-password`, {
            method: "POST", // credentials: 'include', not needed as ADMIN does not use COOKIES
            headers: {
              "Content-Type": "application/json",     // must be set manually to prevent error
            },
            body: JSON.stringify(formFieldInput)
          });
        
          const data = await response.json();
            
          if(!response.ok){
            if(Array.isArray(data.error_message)){
                const arrayError = data.error_message[0];
                alert(arrayError.msg);
                return false;
            }
            else{
                alert(data.error_message);
                return false;
            }           
          }
              
          if(data.success){
            alert(`${data.message}. Kindly login with your new password to continue.`);
            return true;
          }
        }catch(error){
            console.error("Error: ", error)
        } 
    }, [viteApiUrl]);   


    // GET CURRENT ADMIN
    const getCurrentAdmin = useCallback(()=>{
        try {
          const admin = localStorage.getItem('admin'); // isAuthenticated become "true" if admin is found
          const parseAdmin = admin ? JSON.parse(admin) : null;
          return parseAdmin;
        // eslint-disable-next-line no-unused-vars
        } catch (error) {
          return null;
        }
    }, []);


    // Initialize "setAdmin" LoginReg state once component is mounted. isAutgenticated becomes "true"
    // once an admin is found in the localStorage
     useEffect(()=>{
        const currentAdmin = getCurrentAdmin();
        setAdmin(currentAdmin);
    }, [getCurrentAdmin]);


    const contextValue = {
        // states
        admin,
        isAuthenticated: !!admin,    // isAuthenticated is "false", until an admin is created after 
                                    // login or existing admin is found in localStorage
        // methods
        register,
        login,
        logout,
        updatePassword,
        getCurrentAdmin
    }

    // use "{children}" below if it is used as parameter i.e. LoginRegContextProvider({children}) 
    return(
        <LoginRegContext.Provider value={contextValue}>
            {props.children}
        </LoginRegContext.Provider>
    );
}


export {LoginRegContext, LoginRegContextProvider}