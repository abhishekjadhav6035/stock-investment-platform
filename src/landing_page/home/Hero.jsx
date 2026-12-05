import React from "react";

function Hero() {
    return (
        <div className="container p-5 mb-5 ">
            <div className="row text-center">
                <img src="media/images/homeHero.png" alt="Hero Image " className="mb-5" />
                <h1 className="mt-5">Invest in everything</h1>
                <p>Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button className="btn btn-primary mt-5 fs-6" style={{width:"30%", margin: "0 auto"}}>Sign up for free</button>
            </div>
        </div>
    );
}

export default Hero;