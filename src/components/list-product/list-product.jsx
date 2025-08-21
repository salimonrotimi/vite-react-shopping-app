import React, {useState, useEffect, useCallback } from 'react'
import './list-product.css'
import edit_image_icon from '../../assets/edit-icon.png'
import remove_image_icon from '../../assets/remove-icon.png'
import { Link } from 'react-router-dom';

function ListProduct() {
  const viteApiUrl = import.meta.env.VITE_API_URL;
  const [allProductsList, setAllProductsList] = useState([]);

  // GET all products:
  const fetchAllProducts = useCallback(async () => {
    try{
        const response = await fetch(`${viteApiUrl}/api/product`, {
            method: 'GET',                              
        });
        // OR simply use the fetch() function without setting the "method" and "headers" as it is 
        // "GET" and "json" by default i.e. 
        // const response = await fetch(`${viteApiUrl}/api/product`, {credentials: 'include'});

        const data = await response.json();

        if(!response.ok){
            alert(data.error_message);
            throw new Error(`Error status: ${response.status}`);
        }        

        if(data.success){     
            setAllProductsList(data.final_results);
            console.log(data.final_results);
        }
        else{
            alert("Products retrieval failed.")
        }
    }catch(error){
        console.error("Error: ", error)
    }
  }, [viteApiUrl]);

  // call the "fetchAllProducts()" function once immediately after the component has loaded
   useEffect(()=>{
    fetchAllProducts();   
  },[fetchAllProducts]);


  // DELETE a product
  const removeProduct = async(url_id) => {
    const confirmDialog = window.confirm('Are you sure you want to delete? This action is not reversible.')
    
    if(!confirmDialog){
        return;
    }
    
    try{
        const response = await fetch(`${viteApiUrl}/api/product/${url_id}`, {
            method: 'DELETE',
        })

        if(!response.ok){
            throw new Error(`Error status: ${response.status}`);
        }

        const data = await response.json();

        if(data.success){
            alert(data.message)
        }
        else{
            alert("Product delete failed.")
        }

    }catch(error){
        console.error("Error: ", error);
    }

    await fetchAllProducts();
  }


  return (
    <div className='listproduct'>
        <h2>All Products List</h2>
        <div className="listproduct-main">
            <p>Product</p>
            <p>Title</p>
            <p>Old Price</p>
            <p>New Price</p>
            <p>Category</p>
            <p className='remove-header'>Edit Remove</p>
        </div>
        <div className="allproduct-list">
            <hr/>
                {allProductsList.map((dataItem, index)=>{
                    return <>
                                <div key={index} className='listproduct-main listproduct-format'>
                                    <img src={dataItem.product_image} className='listproduct-image'/>
                                    <p>{dataItem.product_title}</p>
                                    <p>&#8358;{dataItem.old_price}</p>
                                    <p>&#8358;{dataItem.new_price}</p>
                                    <p>{dataItem.category}</p>
                                    <div className="listproduct-edit-remove">
                                        <Link to={`/admin/addproduct/${dataItem.product_id}`}>
                                            <img src={edit_image_icon} className='listproduct-edit'/>
                                        </Link>
                                        <img onClick={()=>{removeProduct(dataItem.product_id)}} src={remove_image_icon} className='listproduct-remove'/>
                                    </div>
                                </div>
                                <hr/>
                           </>
                })}       
        </div>
    </div>
  )
}

export default ListProduct