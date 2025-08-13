import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import Logo from "../assets/logo.png";
import "./nav_style.css";
import { GoHome } from "react-icons/go";
import { CiShoppingCart } from "react-icons/ci";
import { PiStorefrontLight } from "react-icons/pi";
import { IoSearchSharp } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";
import { useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { filterd_reducer } from "../redux/slices/search_slice";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  function toggle_open() {
    setIsOpen((prev) => !prev);
  }

  function send_search() {
    dispatch(filterd_reducer(text));
  }
  function reset_search() {
    setText("");
    dispatch(filterd_reducer(""));
  }

  const isActiveLink = ({ isActive }) => {
    return isActive ? "active link" : "link";
  };

  const isActiveLink2 = ({ isActive }) => {
    return isActive ? "active link-2" : "link-2";
  };

  const isActiveLink3 = ({ isActive }) => {
    return isActive ? "active auth" : "auth";
  };

  return (
    <>
      <div className="navbar">
        <div className="logo">
          <img src={Logo} alt="blendo-logo" className="logo-image" />
        </div>

        <div className="links">
          <div className="main-links">
            <NavLink to="/" className={isActiveLink}>
              <GoHome className="ic" />
            </NavLink>
            <NavLink to="/shop" className={isActiveLink}>
              <PiStorefrontLight className="ic" />
            </NavLink>
            <NavLink to="/cart" className={isActiveLink}>
              <CiShoppingCart className="ic" />
            </NavLink>
          </div>
        </div>
        <button className="burger" onClick={toggle_open}>
          <GiHamburgerMenu />
        </button>
        <div className={isOpen ? "auth-lv open" : "auth-lv"}>
          <div className="sec-links">
            <NavLink to="/offers" className={isActiveLink2}>
              Offers
            </NavLink>
            <NavLink to="/about" className={isActiveLink2}>
              About
            </NavLink>
            <NavLink to="/privacys" className={isActiveLink2}>
              Privacy
            </NavLink>
          </div>
          <div className="th-links">
            <NavLink to="/login" className={isActiveLink3}>
              Login
            </NavLink>
            <NavLink to="/register" className={isActiveLink3}>
              Sign-up
            </NavLink>
          </div>
        </div>
      </div>
      {location.pathname === "/shop" && (
        <div className="search-bar">
          <input
            type="search"
            placeholder="Search.."
            value={text}
            onChange={(e) => {
              setText(e.target.value);
            }}
          />
          <button onClick={send_search}>
            <IoSearchSharp />
          </button>
          <button  style={{padding:"5px 15px"}}onClick={reset_search}>X</button>
        </div>
      )}
    </>
  );
};

export default Navbar;
