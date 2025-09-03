import {BrowserRouter, Routes,Route,Link} from "react-router-dom";
import ShoppingComponent from "../components/ShoppingComponent";

export default function  SpaComponentDiff()
{

 function HTML(){
   return(
    <>
   <main>
   <h2>Html</h2>
      <p>IT is a markup Language..</p>
     </main>
 </>
   )
 }
 function CSS(){
    return(
        <>
    <main>
    <h2>Css</h2>
    <p>It is a style stylesheet</p>
 </main>
</>  
    )
 }
 function JAVASCRIPT(){
    return(
        <>
    <main>
   <h2>Javascript</h2>
      <p>It is a progrmming Language....</p>
     </main>
    </>
    )
 }

   return(
    <div className="conatainer-fluid">
        <BrowserRouter>
        <nav>
           <ul>
            <li><Link to="/html">HTML</Link></li>
            <li><Link to="/css">CSS</Link></li>
            <li><Link to="/javascript">JAVASCRIPT</Link></li>
            <li><Link to="/shopping">SHOP HOME</Link></li>
           </ul>
        </nav>
        <hr/>
    
        <Routes>
            <Route path="/shopping" element={
            <ShoppingComponent/>
            }/>

            
           <Route path="html"  element={
            <HTML/>
           } />
           <Route path="css"  element={
            <CSS/>
           } />
           <Route path="javascript"  element={
              <JAVASCRIPT/>
           } />
            <Route path="/"  element={
            <main>
                <h2>Home</h2>
                <p>Tutorial Point....</p>
            </main>
            }/>
            <Route path="*"  element={
            <main>
                <code>Page NotFound: Your requested page is not Available</code>
            </main>
            }/>
        </Routes>
        </BrowserRouter>
        

    </div>
   )
}
