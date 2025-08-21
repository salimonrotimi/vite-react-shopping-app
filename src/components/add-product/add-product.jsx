import React, {useState, useEffect, useCallback} from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import './add-product.css'
import upload_icon from '../../assets/upload-area.png'


function AddProduct() {
  
  const viteApiUrl = import.meta.env.VITE_API_URL;
  const navigateTo = useNavigate();
  // useParams() extracts the id value passed through the <Link> in the list-product.jsx file
  const {itemId} = useParams()   // "itemId" is declared in the <Route> tag in Admin.jsx file 
  const itemIdNum = Number(itemId)  // converts "itemId" from string to a number for ternary operations
  
  const [imageFile, setImageFile] = useState(null); // state change for the file field during upoload

  const initialFormData ={
    product_id: "",
    product_title: "",
    old_price: "",
    new_price: "",
    category: "",
    product_image: null
  }
  // combines the states change for all other input fields and set it together at once
  const [productDetails, setProductDetails] = useState(initialFormData);
  // OR each input field states can be set separately from each other. An example is shown below:
  // const [productTitleField, setProductTitleField] = useState('');

  // GET data using the params id passed from the list-product.jsx file
  const fetchProductById = useCallback(async () => {
    try{
        const response = await fetch(`${viteApiUrl}/api/product/${itemId}`, {
            method: 'GET',                              
        });
        // OR simply use the fetch() function without setting the "method" and "headers" as it is 
        // "GET" and "json" by default i.e. 
        // const response = await fetch(`${viteApiUrl}/api/product/${itemId}`, {credentials: 'include'});

        if(!response.ok){
            throw new Error(`Error status: ${response.status}`);
        }

        const data = await response.json();

        if(data.success){     
            setProductDetails(data.resultObject);   // pass the retrieved data to productDetails
            console.log(data.resultObject);
        }
        else{
            alert("Could not retrieve product for editing.")
        }
    }catch(error){
        console.error("Error: ", error)
    }
  }, [viteApiUrl, itemId]);

  // call the "fetchAllProductById()" function once immediately after the component has loaded
  useEffect(()=>{
    fetchProductById();
  },[fetchProductById]);

  const handleImageChange = (event) => {
    setImageFile(event.target.files[0]);
  }

  const handleChange = (event) => {
    setProductDetails({...productDetails, [event.target.name]: event.target.value})
  }
  // OR each <input/> firld can be changed separately by adding "onChange" to each input field e.g.
  // <input onChange={event => setProductTitleField(event.target.value)} />

  // ADD PRODUCT
  const addProduct = async (event) => {
    event.stopPropagation(); // prevent events from passing to the parent elements

    // Destructured on the needed field from productDetails
    const {product_title, old_price, new_price, category} = productDetails;

    if(!product_title || !old_price || !new_price || !category || !imageFile){
        alert('Please fill all fields to continue.')
    }    

    //using content-type "multipart/form-data" for "FormData". It is set by default by the browser
    // create a new form with FormData() and append "fieldnames" and "values" for each input field
    const formData = new FormData();    // used since the form contains image file and text inputs
    // use "JSON.stringify()" or "URLSearchParams()" for ordinary text inputs.
    formData.append('product_title', product_title);
    formData.append('old_price', old_price);
    formData.append('new_price', new_price);
    formData.append('category', category);
    formData.append('image', imageFile);    //image file from user's computer

    // Check the browser console to see if the form data entries are being captured
    // console.log("FormData contents:");
    // for(let [key, value] of formData.entries()){
    //    console.log("Fieldname: "+key, ", ", "Value: "+value);
    // }

    try{
        // connect to the backend product Post API route
        const response = await fetch(`${viteApiUrl}/api/product/upload`, {
            method: "POST",
            headers: {
                // "Content-Type": "multipart/form-data",       // optional, browser sets it.
                Accept: "application/json"
            },
            body: formData
        });

        if(!response.ok){
            throw new Error(`Error status: ${response.status}`)
        }

        const data = await response.json();

        if(data.success){
            console.log(data);
            alert(`${data.message}. File upload size: ${data.original_size}. Processed size: ${data.processed_size}.`);
            navigateTo('/admin/listproduct', {replace: true});
        }else{
            alert('Product upload failed.');
            return;
        }
    }catch(error){
        console.error("Error: ", error);
    }
  }

  // UPDATE existing product
  const updateProduct = async (event) => {
    event.preventDefault(); // prevents the page from refreshing after submitting a form

    productDetails.product_id = itemIdNum;

    // Destructured on the needed field from productDetails
    const {product_id, product_title, old_price, new_price, category} = productDetails;

    if(!imageFile){
        alert('Please re-upload or change image to continue.');
    }
    
    //using content-type "multipart/form-data" for "FormData". It is set by default by the browser
    // create a new form with FormData() and append "fieldnames" and "values" for each input field
    const formData = new FormData();    // used since the form contains image file and text inputs
    // use "JSON.stringify()" or "URLSearchParams()" for ordinary text inputs.
    formData.append('product_id', product_id);
    formData.append('product_title', product_title);
    formData.append('old_price', old_price);
    formData.append('new_price', new_price);
    formData.append('category', category);
    formData.append('image', imageFile);

    try{
        // connect to the backend product Post API route
        const response = await fetch(`${viteApiUrl}/api/product/${itemId}`, {
            method: "PUT",
            headers: {
                // "Content-Type": "multipart/form-data",       // optional, browser sets it.
                Accept: "application/json"
            },
            body: formData
        });

        if(!response.ok){
            throw new Error(`Error status: ${response.status}`)
        }

        const data = await response.json();

        if(data.success){
            console.log(data);
            alert(`${data.message}. File update size: ${data.original_size}. Processed size: ${data.processed_size}.`);
            navigateTo('/admin/listproduct', {replace: true});
        }else{
            alert('Product upload failed.');
            return;
        }
    }catch(error){
        console.error("Error: ", error);
    }
  }

  return (
    <div className='add-product-container'>
        <h2>{(itemIdNum > 0) ? "Edit Product" : "Add Product"}</h2>
        <div className="addproduct-field">
            <div>
                <label>Product Title:</label>
                <input type='text' name='product_title' onChange={handleChange} value={productDetails.product_title} placeholder='Enter product title here '/>
            </div>
            <div>
                <span className='addproduct-price'>
                    <div className="addproduct-actual-price">
                        <label>Actual Price:</label>
                        <input type='text' name='old_price' onChange={handleChange} value={productDetails.old_price} placeholder='Enter product actual price here '/>
                    </div>
                    <div className="addproduct-promo-price">
                        <label>Promo Price:</label>
                        <input type='text' name='new_price' onChange={handleChange} value={productDetails.new_price} placeholder='Enter product promo price here '/>
                    </div>
                </span>
            </div>
            <div className='select'>
                <label>Product Category:</label>
                <select name='category' onChange={handleChange} value={productDetails.category} className='select-product'>
                    <option value=''>Choose category</option>
                    <option value='men'>Men</option>
                    <option value='women'>Women</option>
                    <option value='kids'>Kids</option>
                    <option value='couples'>Couples</option>
                </select>
            </div>
            <div>
                {itemIdNum > 0
                ? <>
                    <label htmlFor='file-upload'>
                        <img src={imageFile ? URL.createObjectURL(imageFile) : productDetails.product_image} className='thumbnail-image'/>
                    </label>
                    <input type='file' name='image' id='file-upload' onChange={handleImageChange} hidden/>
            
                  </>
                : <>
                    <label htmlFor='file-upload'>
                        <img src={imageFile ? URL.createObjectURL(imageFile) : upload_icon} className='thumbnail-image'/>
                    </label>
                    <input type='file' name='image' id='file-upload' onChange={handleImageChange} hidden/>
                  </>
                }
            </div>
            <div>
                <button className='addproduct-btn' onClick={(itemIdNum > 0) ? updateProduct : addProduct}>
                    {(itemIdNum > 0) ? "Submit Edit" : "Add Product"}
                </button>
            </div>
        </div>        
    </div>
  )
}

export default AddProduct