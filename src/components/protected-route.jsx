import React, {useContext} from 'react'
import { LoginRegContext } from '../context/loginreg-context';
import { Navigate } from 'react-router-dom'


const ProtectedRoute = ({children}) => {
  const {isAuthenticated} = useContext(LoginRegContext);   // isAuthenticated is !!admin i.e. "false" 
  // in useContext() in this case provided user has not been created for localStorage through login.
  
  //if true (!false i.e. user is not authenticated) then redirect to the login-register page.
  if(!isAuthenticated){ 
    return <Navigate to="/" replace />
  }
  // otherwise
  return children;      // return props.children;  if (props) is used as the function parameter.
  // children refers to whatever component tag is inside the <ProtectedRoute></ProtectedRoute> tag
}

export default ProtectedRoute