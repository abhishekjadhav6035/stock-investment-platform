import React from "react";

function Footer() {
  return (
    <footer className="bg-light border-top mt-5 pt-5 pb-4 text-muted">
      <div className="container">
        {/* Top 4-Column Section */}
        <div className="row gy-4 pb-5">
          {/* Column 1: Logo, Copyright & Social Icons */}
          <div className="col-12 col-md-3">
            <img
              src="media/images/logo.svg"
              alt="Zerodha Logo"
              style={{ width: "130px" }}
              className="mb-3"
            />
            <p className="small mb-3" style={{ fontSize: "0.8rem" }}>
              © 2010 - 2024, Not Zerodha Broking Ltd.
              <br />
              All rights reserved.
            </p>
            {/* Social Media Icons (Using FontAwesome / Bootstrap Icons classes) */}
            <div className="d-flex gap-3 fs-5 text-secondary">
              <a href="#" className="text-secondary text-decoration-none" aria-label="Twitter">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="text-secondary text-decoration-none" aria-label="Facebook">
                <i className="fa-brands fa-square-facebook"></i>
              </a>
              <a href="#" className="text-secondary text-decoration-none" aria-label="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="text-secondary text-decoration-none" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="#" className="text-secondary text-decoration-none" aria-label="Telegram">
                <i className="fa-brands fa-telegram"></i>
              </a>
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="col-6 col-md-3">
            <h6 className="text-dark fw-semibold mb-3">Company</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><a href="#" className="text-muted text-decoration-none">About</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Products</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Pricing</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Referral programme</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Careers</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Zerodha.tech</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Press &amp; media</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Zerodha cares (CSR)</a></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="col-6 col-md-3">
            <h6 className="text-dark fw-semibold mb-3">Support</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><a href="#" className="text-muted text-decoration-none">Contact</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Support portal</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Z-Connect blog</a></li>
              <li><a href="#" className="text-muted text-decoration-none">List of charges</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Downloads &amp; resources</a></li>
            </ul>
          </div>

          {/* Column 4: Account */}
          <div className="col-12 col-md-3">
            <h6 className="text-dark fw-semibold mb-3">Account</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><a href="#" className="text-muted text-decoration-none">Open an account</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Fund transfer</a></li>
              <li><a href="#" className="text-muted text-decoration-none">60 day challenge</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Regulatory Disclaimer Text */}
        <div className="text-muted" style={{ fontSize: "0.68rem", lineHeight: "1.6" }}>
          <p>
            Zerodha Broking Ltd.: Member of NSE &amp; BSE – SEBI Registration no.: INZ000031633 CDSL:
            Depository services through Zerodha Securities Pvt. Ltd. – SEBI Registration no.:
            IN-DP-100-2015 Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI
            Registration no.: INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154, 4th
            Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru -
            560078, Karnataka, India. For any complaints pertaining to securities broking please
            write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you
            carefully read the Risk Disclosure Document as prescribed by SEBI | ICF
          </p>
          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory
            details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID.
            Benefits: Effective Communication, Speedy redressal of the grievances
          </p>
          <p>
            Investments in securities market are subject to market risks; read all the related
            documents carefully before investing.
          </p>
          <p className="mb-0">
            "Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs
            with your stock brokers. Receive information of your transactions directly from Exchange
            on your mobile/email at the end of the day. Issued in the interest of investors. KYC is
            one time exercise while dealing in securities markets - once KYC is done through a SEBI
            registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear Investor, if you are
            subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account
            number and sign the IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your bank account. As a
            business we don't give stock tips, and have not authorized anyone to trade on behalf of
            others. If you find anyone claiming to be part of Zerodha and offering such services,
            please create a ticket here.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
