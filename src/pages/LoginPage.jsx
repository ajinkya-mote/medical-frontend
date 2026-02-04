import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState({
    username: "",
    password: ""
  });

  const handleLogin = () => {
    const success = login(data.username, data.password);

    if (success) {
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 shadow rounded w-80">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Admin Login
        </h2>

        <input
          className="input mb-3"
          placeholder="Username"
          onChange={e =>
            setData({ ...data, username: e.target.value })
          }
        />

        <input
          type="password"
          className="input mb-4"
          placeholder="Password"
          onChange={e =>
            setData({ ...data, password: e.target.value })
          }
        />

        <button
          onClick={handleLogin}
          className="btn-primary w-full"
        >
          Login
        </button>

        <p className="text-sm text-gray-500 mt-4 text-center">
          admin / admin
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
