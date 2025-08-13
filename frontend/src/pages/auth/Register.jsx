import { Link, useNavigate } from "react-router-dom";
import "./auth.css";
import Logo from "../../assets/logo.png";

const Register = () => {
  const navigate = useNavigate();
  function navigator() {
    navigate("/", { replace: true });
  }
  return (
    <div className="relative login-page">
      <div className="the-logo">
        <img onClick={navigator} src={Logo} alt="logo" />
      </div>
      <input type="text" placeholder="Username.." />
      <input type="email" placeholder="Email.." />
      <input type="address" placeholder="Address.." />
      <input type="password" placeholder="Password.." />
      <input type="password" placeholder="Rewrite your Password.." />
      <button>Send</button>

      <div className="options">
        <Link className="reset" to="/reset-password">
          Reset Password
        </Link>
        <Link className="reset" to="/login">
          Login
        </Link>
      </div>
    </div>
  );
};

export default Register;
