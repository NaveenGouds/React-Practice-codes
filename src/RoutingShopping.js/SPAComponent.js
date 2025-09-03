
import {BrowserRouter, Routes,Route,Link} from "react-router-dom";

export default function  SPAComponent()
{
   return(
    <div className="conatainer-fluid">
        <BrowserRouter>
        <nav>
           <ul>
            <li><Link to="/html">HTML</Link></li>
            <li><Link to="/css">CSS</Link></li>
            <li><Link to="/javascript">JAVASCRIPT</Link></li>
           </ul>
        </nav>
        <hr/>
    
        <Routes>
           <Route path="html"  element={
            <main>
                <h2>HTML</h2>
                <p>IT is a markup Language..</p>
            </main>
           } />
           <Route path="css"  element={
            <main>
                <h2>CSS</h2>
                <p>It is a style stylesheet</p>
            </main>
           } />
           <Route path="javascript"  element={
            <main>
                <h2>JAVASCRIPT</h2>
                <p>It is a progrmming Language....</p>
            </main>   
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
