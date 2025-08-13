import "./auth.css";
import { Link } from "react-router-dom";
import Logo from "../../assets/logo.png";
import { useNavigate } from "react-router-dom";
const ResetPassword = () => {
   const navigate = useNavigate();
   function navigator() {
     navigate("/", { replace: true });
   }
  return (
    <div className="relative login-page">
      <div className="the-logo">
        <img onClick={navigator} src={Logo} alt="logo" />
      </div>
      <input type="email" required placeholder="Enter your email" />
      <button>Submit</button>
      <p>Enter your email and we will send OPT code to reset your password</p>
      <div className="options">
        <Link className="reset" to="/login">
          Login
        </Link>
        <Link className="reset" to="/register">
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default ResetPassword;
