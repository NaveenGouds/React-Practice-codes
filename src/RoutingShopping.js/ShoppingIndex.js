
  import { BrowserRouter as Router ,Routes,Route,Link} from "react-router-dom" ;
  //  react uses virtual dom ..,virtual dom  needs  to interacts with  actualdom, so  these browser router will do is  it allows routing to interact with actual dom then only navigation can happen 
import Electronics from "./Electronics"
import Footwear from "./Footwear"
import Fashion from "./Fashion"
import ShoppingComponent from "../components/ShoppingComponent"
  


 export default function ShoppingIndex()
 {
    return(
        <div className="container-fluid">
            <Router>
                <ul>
                    <li><Link to={"/electronics"}>Electronics</Link></li>
                    <li><Link to={"/footwear"}>Footwear</Link></li>
                    <li><Link to={"/fashion"}>Fashion</Link></li>
                    <li><Link to={"/shopping"}>Shop Home</Link></li>   
                </ul>
                <hr/>
                <Routes>
                    <Route path="/electronics" element={<Electronics/>}></Route>
                    <Route path="/footwear" element={<Footwear/>}></Route>
                    <Route path="/fashion" element={<Fashion/>}></Route>
                    <Route path="/shopping" element={<ShoppingComponent/>}></Route>
                </Routes>
            </Router>
        </div>
    )
 }

