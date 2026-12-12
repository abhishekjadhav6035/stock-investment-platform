import React from "react";
import { Link } from "react-router-dom";


const platforms = [
  {
    name: "Zerodha Fund House",
    logo: "media/images/zerodhaFundhouse.png",
    description:
      "Our asset management venture that is creating simple and transparent index funds to help you save for your goals.",
  },
  {
    name: "Sensibull",
    logo: "media/images/sensibullLogo.svg",
    description:
      "Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.",
  },
  {
    name: "Tijori",
    logo: "media/images/tijori.svg",
    description:
      "Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.",
  },
  {
    name: "Streak",
    logo: "media/images/streakLogo.png",
    description:
      "Systematic trading platform that allows you to create and backtest strategies without coding.",
  },
  {
    name: "smallcase",
    logo: "media/images/smallcaseLogo.png",
    description:
      "Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.",
  },
  {
    name: "Ditto",
    logo: "media/images/dittoLogo.png",
    description:
      "Personalized advice on life and health insurance. No spam and no mis-selling.",
  },
];

function Universe() {
    
    return (
        <div className="container mt-5">
            <div className="row text-center">
                <h1>The Zerodha Universe</h1>
                <p>Extend your trading and investment experience even further with our partner platforms</p>
            </div>
            <div className="container my-5 py-4 text-center">
                <div className="row g-5">
                    {platforms.map((item, index) => (
                        <div key={index} className="col-12 col-md-4 px-4">
                            <img
                                src={item.logo}
                                alt={item.name}
                                style={{ height: "52px", objectFit: "contain" }}
                                className="mb-3"
                            />
                            <p className="text-muted small px-2" style={{ lineHeight: "1.6" }}>
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-5">
                    <Link
                        to="/signup"
                        className="btn btn-primary fs-5 px-4 py-2"
                        style={{ backgroundColor: "#387ed1", borderColor: "#387ed1" }}
                    >
                        Sign up for free
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Universe;