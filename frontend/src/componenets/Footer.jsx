import { Link } from "react-router-dom";
import Logo from "../assets/logo.png";
import "./footer.css"



const Footer = () => {
  return (
    <div className="Footer">
      <div className="footer-logo">
        <img src={Logo} alt="logo" className="logo" />
      </div>
      <div className="footer-links">
        <Link>Facebook</Link>
        <Link>Instgrame</Link>
        <Link>Contact Us</Link>
      </div>
    </div>
  );
};

export default Footer;
