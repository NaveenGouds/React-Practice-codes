import React from "react";

export default class ClassOneWayBinding extends React.Component
{
    constructor(props){
        super(props);
        this.state={
            Title:'ProductDetails',
            Name:'SamsungTv',
            Price:56378,
            Stock:'true',
            Cities:["Delhi","Hyd"],
            Rating:{rate:4.5,count:5420}
        }

        }

        render(){
            return(
                <div className="container-fluid">
                    <h2>{ this.state.Title}</h2>
                    <dl>
                       <dt>Name</dt>
                       <dd>{this.state.Name}</dd>
                       <dt>Price</dt>
                       <dd>{this.state.Price}</dd>
                       <dt>Stock</dt>
                       <dd>{(this.state.Stock==true)?"Available":"Out of Stock"}</dd>
                       <dt>Cities</dt>
                       <dd>
                        <ol>
                            {
                                this.state.Cities.map(city=>
                                   <li key={city}>{city}</li> 
                                    )
                            }
                        </ol>
                       </dd>
                       <dt>Rating</dt>
                       <dd>
                        <span className="bi bi-star-fill text-success">,</span>{this.state.Rating.rate}[{this.state.Rating.count}]
                       </dd>
                    </dl>
                </div>
            )
        }

 }


    