import React, {useState, useContext} from 'react';
import './register.css';
import { LoginRegContext } from '../../context/loginreg-context';
import { inputSanitizer } from '../../utils-security/input-security';
import { validateFormRegister } from '../../utils-security/form-validator';
import {useNavigate} from 'react-router-dom';
import toast from "react-hot-toast"; // install with npm, add the "Toaster" component and its properties
// <Toaster position="top-center" reverseOrder={false}/> under the <BrowserRouter> in App.jsx


function Register() {
  const navigateTo = useNavigate();
  const {register} = useContext(LoginRegContext);
  const [isChecked, setIsChecked] = useState(false);    // isChecked is initially set to "false"
  const [formField, setFormField] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: ""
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

  const passwordMatch = formField.password === formField.confirm_password && formField.password !== '' && formField.confirm_password !== '';
  // OR const isMatch = formField.password === formField.confirm_password && formField.password && formField.confirm_password;

  if(passwordMatch){
    toast.success("Password matched."); 
  }


// SIGNUP/REGISTER
  const signupApi = async(e) => {
    e.preventDefault();
    
    const {username, email, password, confirm_password} = formField;

    if(!username || !email || !password || !confirm_password){
        alert('Please fill all fields to continue.')
        return;
    }

    const errors = validateFormRegister(formField); // get all the errors from the imported "validateForm()""
    
    // Get all the keys with errors from the "errors" variable. Its length will be zero if no error.
    if (Object.keys(errors).length > 0) {
      Object.values(errors).forEach((error) => {
        toast.error(error);
      });
      return;
    }
    else{
      // if newErrors length is zero or less, toast success message
      toast.success("Form inputs are valid."); 
    }
     
    const register_status = await register(formField);

    if(register_status === true){
      navigateTo('/admin', {replace: true}); // If registration is successful, redirect user 
      // to the login page for authentication. Else, remain on the register page. 
    }
    else{
      return;
    }
  }

  return (
    <div className='register'>
      <div className="register-container">
        <h2>Register Admin</h2>

        <div className="register-fields">
          <p>
            <label htmlFor='username'>Username: </label>
            <input type='text' name='username' onChange={handleChange}  placeholder='Enter your username'/>
          </p>
          <p>
            <label htmlFor='email'>Email:</label>
            <input type='text' name='email' onChange={handleChange} placeholder='Enter your email'/>
          </p>
          <p>
            <label htmlFor='password'>Password: </label> 
            <input type='password' name='password' onChange={handleChange} placeholder='Enter your password'/>
          </p>
          <p>
            <label htmlFor='confirm_password'>Confirm Password: </label> 
            <input type='password' name='confirm_password' onChange={handleChange} placeholder='Re-enter your password'/>
          </p>
          <div className="agree-terms">
            <input type="checkbox" checked={isChecked} onChange={handleChecked}/>
            <span>By continuing, I agree to terms of use and privacy policy.</span>
          </div>
          <p className='btn-center'>
            <button onClick={signupApi} disabled={!isChecked}>
              Register
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register