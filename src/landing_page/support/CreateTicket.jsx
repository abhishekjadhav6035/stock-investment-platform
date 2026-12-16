import React from "react";

const ticketSections = [
  {
    title: "Account Opening",
    icon: "fa-plus",
    links: [
      { text: "Online Account Opening", active: false },
      { text: "Offline Account Opening", active: false },
      { text: "Company, Partnership and HUF Account", active: false },
      { text: "Opening", active: false },
      { text: "NRI Account Opening", active: false },
      { text: "Charges at Zerodha", active: false },
      { text: "Zerodha IDFC FIRST Bank 3-in-1 Account", active: false },
      { text: "Getting Started", active: false },
    ],
  },
  {
    title: "Your Zerodha Account",
    icon: "fa-user-o",
    links: [
      { text: "Your Profile", active: false },
      { text: "Account modification", active: false },
      {
        text: "Client Master Report (CMR) and Depository Participant (DP)",
        active: false,
      },
      { text: "Nomination", active: true },
      { text: "Transfer and conversion of securities", active: false },
    ],
  },
  {
    title: "Funds",
    icon: "fa-inr",
    links: [
      { text: "Add money", active: false },
      { text: "Withdraw money", active: false },
      { text: "Add bank accounts", active: false },
      { text: "eMandates", active: false },
    ],
  },
];

function CreateTicket() {
    return (
        <div className="container my-5">
            <div className="row g-4 ">
              {ticketSections.map((section,colIndex)=> (
                <div key={colIndex} className="border rounded-1 h-100 bg-white">
                    <div className="d-flex align-items-center border-bottom">
                        <i className={`fa ${section.icon}`} aria-hidden="true"></i>
                     <h4>{section.title}</h4>
                    </div>
                     <div className="container co">
                        <ul>
                            {section.links.map((item,index) => {
                              return <li key={index}><a 
                              style={{textDecoration: "none"}} href="">{item.text}</a></li>;
                            })}
                            
                        </ul>
                     </div>
                </div>
                
              ))}
            </div>
        </div>
    );
}

export default CreateTicket;