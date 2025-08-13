import { Link } from "react-router-dom";
import "./auth.css";
import Logo from "../../assets/logo.png";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const navigate = useNavigate();
  function navigator() {
    navigate("/", { replace: true });
  }
  return (
    <div className="relative login-page">
      <div className="the-logo">
        <img onClick={navigator} src={Logo} alt="logo" />
      </div>
      <input type="text" placeholder="Username" />
      <input type="password" placeholder="Password" />
      <button>Send</button>
      <div className="options">
        <Link className="reset" to="/reset-password">
          Reset Password
        </Link>
        <Link className="reset" to="/register">
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default Login;
