import "./Logo.css"

export default function Logo() {
  return (
    <div className="logo-container">
      <h1 className="logo-title">
        <span className="logo-d">D</span>
        <span className="logo-r">R</span>
      </h1>
      <p className="logo-slogan">
        This website is for motel owners to check if a guest is safe to rent.<br />
        If the person is found on the <span className="highlight">“Do Not Rent”</span> list, the owner should not give a room.<br />
        Prevent fraud and protect your business.
      </p>
      <div className="logo-spacer"></div> {/* Use CSS for responsive spacing */}
    </div>
  );
}

