import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(location?.state?.error || null);
  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }
    setApiError(null);
    try {
      const response = await axios.post(
        "http://localhost:8000/api/betlehulu/User/login",
        { email, password },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.status !== 200) {
        throw new Error(response.data.message || "Login failed");
      }
      const data = response.data;
      localStorage.setItem("token", data.token);

      // Check for signed contract
      await checkContractAndRedirect(data.token);
    } catch (error) {
      setApiError(error.message);
      setErrors({ login: error.message });
    }
  };
  const checkContractAndRedirect = async (token) => {
    try {
      const contractCheckResponse = await axios.get(
        "http://localhost:8000/api/Betlehulu/contract/check-contract",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("Contract check response:", contractCheckResponse); // Log response
      if (
        contractCheckResponse.data &&
        typeof contractCheckResponse.data.found === "boolean"
      ) {
        if (contractCheckResponse.data.found === true) {
          console.log("Contract exists, redirecting to dashboard");
          navigate("/DashboardLandlord");
        } else {
          console.log("Contract not found, redirecting to sign contract");
          navigate("/SignContract");
        }
      } else {
        console.error(
          "Invalid contract check response:",
          contractCheckResponse.data
        );
        navigate("/SignContract");
      }
    } catch (error) {
      console.error("Error checking contract:", error);
      //Redirect to sign contract if contract check fails, can be modified based on requirements
      navigate("/SignContract");
    }
  };

  useEffect(() => {
    if (location?.state?.error) setApiError(location?.state?.error);
  }, [location]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"></div>
      <div className="bg-white mx-auto rounded-2xl shadow-2xl w-full max-w-md z-10">
        <div className="relative p-8">
          <h2 className="text-center text-3xl font-extrabold text-gray-900">
            landlord Login
          </h2>

          {apiError && (
            <div className="mt-4 p-2 bg-red-100 text-red-600 rounded text-center">
              {apiError}
            </div>
          )}

          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className={`appearance-none rounded-md relative block w-full px-3 py-2 border ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-green-500 focus:border-green-500`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className={`appearance-none rounded-md relative block w-full px-3 py-2 border ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-green-500 focus:border-green-500`}
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
