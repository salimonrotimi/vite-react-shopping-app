import React, {useState, useRef, useContext} from 'react'
import { LoginRegContext } from '../../context/loginreg-context'
import './navbar.css'
import shop_logo from '../../assets/shop-logo.png'
import profile_icon from '../../assets/profile-icon.png'
import dropdown_icon from '../../assets/dropdown-icon.png'
import arrowup_icon from '../../assets/arrow-up-icon.png'
import { Link, useNavigate } from 'react-router-dom'

function Navbar() {

  const navigateTo = useNavigate();
  const {logout, isAuthenticated} = useContext(LoginRegContext)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef();    // create a reference to the <ul> tag that will be toggled by the 
  // <img> tag using the "toggleDropdown()" function.

  const handleLogout = async() =>{
    const logout_status = await logout();

    if(logout_status === true){
      dropdownRef.current.classList.toggle("nav-dropdown-close");
      window.location.reload();
      navigateTo("/");
    }
    else{
      return;
    }
    
  }

  const toggleDropdown = () => {
    if(dropdownRef.current){
      setIsDropdownOpen(!isDropdownOpen);
      dropdownRef.current.classList.toggle("nav-dropdown-visible");
    }
  }

  return (
    <div className='navbar'>
        <div className="shop-bar">
            <img src={shop_logo} alt='' className='shop-logo' />
            <div className='shop-label'>
                <span className='shop-label-text'>Shopping Mall</span>
                <span className='admin-panel'>Admin Panel</span>
            </div>
        </div>
        <div className='profile'>
            <img src={profile_icon} alt='' className='profile-icon' />           
            <div>
              {isAuthenticated
               ? <img src={isDropdownOpen ? arrowup_icon : dropdown_icon} 
                      onClick={toggleDropdown}
                      alt='' 
                      className='dropdown-icon' />
               : <></>  
              }
            </div>          
        </div>
        <ul ref={dropdownRef} className='nav-dropdown-list'>
          <li>
            <Link to='/admin/register' style={{color: "black", textDecoration: "none"}}>Add Admin</Link>
          </li>
          <li onClick={handleLogout}>
            <span>Logout</span>
          </li>
        </ul>       
    </div>
  )
}

export default Navbar