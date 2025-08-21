import React, {useContext} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import './sidebar.css'
import shop_cart_icon from '../../assets/shopping-cart-coloured.png'
import product_list_icon from '../../assets/file-icon.png'
import add_admin_icon from '../../assets/add-icon.png'
import logout_admin_icon from '../../assets/logout-icon.png'
import { LoginRegContext } from '../../context/loginreg-context'


function Sidebar() {
  
  const navigateTo = useNavigate();
  const {logout} = useContext(LoginRegContext);

  const handleLogout = async() =>{

    const logout_status = await logout();

    if(logout_status === true){
      window.location.reload();
      navigateTo("/");
    }
    else{
      return;
    }    
  }


  return (
    <div className='sidebar'>
        <Link to="/admin/addproduct" className='add-product'>
            <div className="sidebar-item">
                <img src={shop_cart_icon} alt=''/>
                <p>Add Product</p>
            </div>
        </Link>
        <Link to='/admin/listproduct' className='product-list'>
            <div className="sidebar-item">
                <img src={product_list_icon} alt=''/>
                <p>Product List</p>
            </div>
        </Link>
        <Link to='/admin/register' className='new-admin'>
            <div className="sidebar-item">
                <img src={add_admin_icon} alt=''/>
                <p>New Admin</p>
            </div>
        </Link>
        <div onClick={handleLogout} className='logout-admin'>
            <div className="sidebar-item">
                <img src={logout_admin_icon} alt=''/>
                <p>Logout &nbsp; &nbsp; &nbsp; &nbsp;</p>
            </div>
        </div>
    </div>
  )
}

export default Sidebar