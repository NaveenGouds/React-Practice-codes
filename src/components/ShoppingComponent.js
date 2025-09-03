   import { useState, useEffect} from "react";

   export default function ShoppingComponent(){

   const [categories,setCategories] = useState([]);
   const [products,setProducts] = useState([]);
   const [cartItems,setCartItems]=useState([]);
   const [ itemsCount,setItemsCount]=useState(0);
        
   function GetCartItemsCount(){
    setItemsCount(cartItems.length);
   }

   function LoadCategories(){
    fetch("https://fakestoreapi.com/products/categories")
    .then(response=> response.json())
    .then(data=>{
        data.unshift('all');
        setCategories(data);
     }) 
   }

   function LoadProducts(url){
    fetch(url)
    .then(response=> response.json())
    .then(data=>{
       setProducts(data);
    })
   }
useEffect(()=>{
    LoadCategories();
    LoadProducts('https://fakestoreapi.com/products');
   },[cartItems.length])

 function handleCategoryChange(e){ 
          if (e.target.value=='all'){
            LoadProducts('https://fakestoreapi.com/products')
          }else{
            LoadProducts(`https://fakestoreapi.com/products/category/${e.target.value}`)
              }
          }
                 
    
          function handleAddtoCart(e){
            fetch(`https://fakestoreapi.com/products/${e.target.id}`)
           .then(response=>response.json())
           .then(data=>{
               cartItems.push(data);
               GetCartItemsCount();
           })
              
   
        }
    return(
        <div className="container-fluid">
            <header className="bg-danger text-white text-center p-2 ">
        <h1> <span className="bi bi-cart3"></span> Shopping Home</h1>
            </header>
        <section className="row">
          <nav className="col-2">
        <div>
            <label>
                Select a category
            </label>
            <div>
                <select onChange={handleCategoryChange} className="form-select">
           
                {
                    categories.map(category=>
                       <option key={category}> {category}</option> 
                        
                        )
                }
                </select>
            </div>
        </div>
          </nav>
          <main className="col-8 d-flex flex-wrap overflow-auto " style={{ height:'600px'}}>
            {
                products.map(product=> 
                    <div  key={product.id}    className="card m-2 p-2 w-25" style={{ width:'200px'}}>
                        < img src={product.image}  className="card-image-top" height="150"/>
                    <div className="card-header"style={{height:'160px'}} >
                        <p>{product.title}</p>
                    </div>
                    <div className="card-body">
                    <dl>
                        <dt>Price</dt>
                        <dd>{product.price}</dd>
                         <dt> Rating</dt>
                         <dd>
                            <span className="bi bi-star-fill text-success"></span>
                            {product.rating.rate}<span>[{product.rating.count}]</span>
                         </dd>
                    </dl>
                    </div>
                    <div className="card-footer">
                    <button  id={product.id} onClick={handleAddtoCart} className="btn btn-danger w-100 ">
                      <span className="bi bi-cart4"></span>Add to cart
                    </button>
                    </div>
                    </div>
                    
                    )
            }
         </main>
         <aside className="col-2 mt-2">
          <button className="btn btn-warning w-100">
            <span className="bi bi-cart3"></span>[{itemsCount}] Your cart Items
          </button>
          <table className="table table-hover">
            <thead>
              <tr align='center' v-align='center'>
                <th>Title</th>
                <th>Price</th>
                <th>Preview</th>
              
              </tr>
              <tbody >
                {
                  cartItems.map(item=>
                    <tr key={item.id} >
                      <td >{item.title}</td>
                      <td>{item.price}</td>
                      <td>
                        <img src={item.image} width='50'height='50'/>
                      </td>
                      <td>
                        <button className="btn btn-danger">
                          <span className="bi bi-trash"></span>
                        </button>
                      </td>
                    </tr>
                    )
                }
              </tbody>
            </thead>
          </table>
         </aside>
        </section>
        </div>

    )
   }