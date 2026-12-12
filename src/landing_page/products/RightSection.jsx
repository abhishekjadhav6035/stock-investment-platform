import React from "react";

function RightSection({imageURL, productName, ProductDesctiption, learnMore}) {
    return (
        <div className="container">
            <div className="row">
                
                <div className="col-4 mt-5">
                    <h1>{productName}</h1>
                    <p className="mt-3">{ProductDesctiption}</p>
                    <div>
                        <a className="mb-5 " href={learnMore}>Learn More<i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>
                    

                </div>

                <div className="col-8 mr-5">
                    <img src={imageURL} style={{width:"80%" }}/>
                </div> 
            </div>
        </div>
    );
}

export default RightSection;