import React from "react";
const attrabuteNotes = [
                    "Track account opening",
                    "Track segment activation",
                    "Intraday margins",
                    "Kite user manual",
];
function Hero() {
    return (
        <section className="container-fluid" id="supportHero">
            <div className="p-5 mt-5" id="supportWrapper">
                <h3>Support Portal</h3>
                <a href="">Track Tickets</a>
            </div>
            <div className=" row p-5" >
                <div className="col-6 p-5">
                    <h1>Search for an answer or browse help topics to create a tickit</h1>
                    <input placeholder="Eg. how do I activate F&O" /><br />
                    {
                        attrabuteNotes.map((note) => (
                            <a className="me-4" href="" key={note}>{note}</a>
                        ))
                    }
                 
                </div>
                <div className="col-6 p-5 ">
                    <h1>Featured</h1>
                    <ol>
                        <li><a href="">Current Takeover and Delisting</a></li>
                        <li><a href="">Latest intraday leverages-MIS & Co</a></li>
                    </ol>
                    
                    
                </div>
            </div>
            
        </section>
    );
}

export default Hero;