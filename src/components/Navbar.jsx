import { useEffect, useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showContact, setShowContact] = useState(false); // popup state

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className={`custom-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container d-flex align-items-center justify-content-between">
          <div className="navbar-title">
            DO NOT RENT LIST
          </div>

          <button
            className="btn btn-outline-light create-btn"
            onClick={() => setShowContact(true)}
          >
            Contact Us
          </button>
        </div>
      </nav>

      {/* Contact Popup */}
      {showContact && (
        <div className="contact-overlay" onClick={() => setShowContact(false)}>
          <div
            className="contact-popup"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          >
            {/* Close X */}
            <button className="close-btn" onClick={() => setShowContact(false)}>×</button>

            <h3 className="contact-title">Contact Us</h3>
            <p className="contact-text">
              For inquiries, pricing, or more information about our services, feel free to reach out.<br />
              <strong>Email  :</strong>  moneytracker05@gmail.com<br />
              <strong>Phone  :</strong> +1 (123) 456-7890
            </p>
          </div>
        </div>
      )}
    </>
  );
}
