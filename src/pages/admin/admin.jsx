import React from 'react'
import './admin.css'
import Sidebar from '../../components/sidebar/sidebar'
import {Routes, Route} from 'react-router-dom'
import AddProduct from '../../components/add-product/add-product'
import ListProduct from '../../components/list-product/list-product'
import Register from '../register/register'



function Admin() {
  return (
    <div className='admin'>
        <Sidebar/>
        <div className="routes">
            <Routes>                
                <Route path='/addproduct' element={<AddProduct/>}>
                  <Route path=':itemId' element={<AddProduct/>}/>
                </Route>
                <Route path='/listproduct' element={<ListProduct/>}/>
                <Route path='/register' element={<Register/>}/>
            </Routes>
        </div>
    </div>
  )
}

export default Admin