import React, {useState, useContext} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import './login.css';
import { LoginRegContext } from '../../context/loginreg-context';
import { inputSanitizer } from '../../utils-security/input-security';
import { validateFormLogin } from '../../utils-security/form-validator';
import toast from "react-hot-toast"; // install with npm, add the "Toaster" component and its properties
// <Toaster position="top-center" reverseOrder={false}/> under the <BrowserRouter> in App.jsx


function Login() {
      
  const navigateTo = useNavigate();
  const {login} = useContext(LoginRegContext);  
  const [isChecked, setIsChecked] = useState(false);    // isChecked is initially set to "false"
  const [formField, setFormField] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChecked = (event) => {  // for the checkbox
    setIsChecked(event.target.checked)
  }

  const handleChange = (event) => {

    const {name, value} = event.target;

    let sanitizedValue; 
    // Exclude users password from sanitization as it changes the password into something different
    if(name === "password" || name === "confirm_password"){
      sanitizedValue = value;
    }
    else{
      sanitizedValue = inputSanitizer(value);
    }
    
    setFormField({...formField, [name]: sanitizedValue})
  } 


  // LOGIN
  const loginApi = async(e) => {
    e.preventDefault();

    const {email, password} = formField;
    
    if(!email || !password){
      alert('Please fill all fields to continue.')
      return;
    }       

     const errors = validateFormLogin(formField); // get all the errors from the imported "validateFormLogin()""
    
    // Get all the keys with errors from the "errors" variable. Its length will be zero if no error.
    if (Object.keys(errors).length > 0) {
      Object.values(errors).forEach((error) => {
        toast.error(error);
      });
      return;
    }
    else{
      // if newErrors length is zero or less, toast success message
      toast.success("Form inputs valid."); 
    }

    const login_status = await login(formField);
    
    if(login_status === true){
      navigateTo('/admin', {replace: true}); // If registration is successful, redirect user 
      // to the login page for authentication. Else, remain on the register page. 
    }
    else{
      return;
    }
  }
  
  
  return (
    <div className='login'>
      <div className="login-container">
        <h2>Admin Login</h2>

        <p className='instruction'>Kindly <span>Login</span> to continue</p>

        <div className="login-fields">          
          <p>
            <label htmlFor='email'>Email:</label>
            <input type='text' name='email' onChange={handleChange} value={formField.email} placeholder='Enter your email'/>
          </p>
          <p>
            <label htmlFor='password'>Password: </label> 
            <input type='password' name='password' onChange={handleChange} value={formField.password} placeholder='Enter your password'/>
          </p>
          <div className="agree-terms">
            <input type="checkbox" checked={isChecked} onChange={handleChecked}/>
            <span>By continuing, I agree to terms of use and privacy policy.</span>
          </div>
          <p className='btn-center'>
            <button onClick={loginApi} disabled={!isChecked}>
              Login
            </button>
          </p>
          <div className='center-text'>
            <div>Forget Password?
              <span className='center-login'>
                <Link to='/forgot-password?pid=forget%20pwd&isLogin=false' style={{color: "red", textDecoration: "none"}}>Click here</Link>
              </span>
            </div>            
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login