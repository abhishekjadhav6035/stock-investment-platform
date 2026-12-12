import React from "react";

function Hero() {
    return (
        <div className="container text-center border-bottom p-3 mb-5">
            <h1>Zerodha Products</h1>
            <h3 className="text-muted mt-3 fs-4">Sleek, modern, and intuitive trading platforms</h3>
            <p children="mt-3">Check out our <a href="" style={{textDecoration:"none"}}>investment offerings<i className="fa fa-long-arrow-right" aria-hidden="true"></i></a> </p>
        </div>
    );
}

export default Hero;