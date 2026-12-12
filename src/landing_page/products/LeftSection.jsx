import React from "react";

function LeftSection({imageURL, productName, ProductDesctiption, tryDemo, learnMore, googlePlay, appStore}) {
    return (
        <div className="container">
            <div className="row">
                <div className="col-8 mr-5">
                    <img src={imageURL} style={{width:"80%" }}/>
                </div> 
                <div className="col-4  mt-5">
                    <h1>{productName}</h1>
                    <p className="mt-3">{ProductDesctiption}</p>
                    <div className="mb-5 ">
                        <a style={{ marginRight:"50px" }} href={tryDemo}> Try Demo <i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                        <a href={learnMore}>Learn More<i className="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>

                    <div className="mt-3">
                        <a style={{ marginRight:"50px" }} href={googlePlay}><img src="media/images/googlePlayBadge.svg" /></a>
                        <a href={appStore}><img src="media/images/appstoreBadge.svg" /></a>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default LeftSection;