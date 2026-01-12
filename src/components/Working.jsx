import { useEffect, useRef, useState } from "react";
import "./Working.css";

export default function Working({ searchRef }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  
  const scrollToSearch = () => {
  const el = document.getElementById("search-section");
  if (!el) return;

  const yOffset = -140; // navbar height
  const y =
    el.getBoundingClientRect().top + window.pageYOffset + yOffset;

  window.scrollTo({
    top: y,
    behavior: "smooth",
  });
};




  return (
    <section ref={sectionRef} className="working-section">
      <h2 className={`working-title ${visible ? "show" : ""}`}>
        How It Works
      </h2>

      <div className="working-steps">
        <div className={`working-card delay-1 ${visible ? "show" : ""}`}>
          <div className="icon">🔍</div>
          <h3>Search the Person</h3>
          <p>
            If you have any doubt about a person, search their name or ID
            before renting a room.
          </p>
        </div>

        <div className={`working-card delay-2 ${visible ? "show" : ""}`}>
          <div className="icon">🚫</div>
          <h3>Check Do Not Rent List</h3>
          <p>
            If the person appears in the <strong>Do Not Rent</strong> list,
            other motel owners have reported issues.
            Avoid giving a room to prevent loss.
          </p>
        </div>

        <div className={`working-card delay-3 ${visible ? "show" : ""}`}>
          <div className="icon">🛡️</div>
          <h3>Protect Other Owners</h3>
          <p>
            If fraud happens with you and you have customer details,
            add them to the portal so others stay alert and safe.
          </p>
        </div>
      </div>
    </section>
  );
}
