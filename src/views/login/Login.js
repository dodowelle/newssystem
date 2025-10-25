import { useNavigate } from "react-router-dom";

function Login(props) {
  const navigate = useNavigate();
  console.info("login===", props.history);
  const loginFn = () => {
    localStorage.setItem("token", "13234254");
    navigate("/home");
  };
  return (
    <div>
      Login
      <button onClick={loginFn}>登录</button>
    </div>
  );
}

export default Login;
