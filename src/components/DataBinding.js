  export default function DataBinding(){
    var categories= ["All","Electronics","Fashion","Footwear"];

    return(
       <div className="container">
        <h2>Categoreis</h2>
        <ol>
            {
            categories.map(category=>
            <li key={category}> {category}</li>
            
            )
            }
        </ol>
        <h2>Select a category</h2>
        <select>
        {
            categories.map(category=>
                <option key={category}  value={category}>{category}</option>
                )
        }
        </select>
       </div>
    )
  }