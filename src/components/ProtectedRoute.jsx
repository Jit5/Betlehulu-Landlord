import { Navigate, useLocation } from "react-router-dom";
import PropTypes from "prop-types";
import Header from "./Header";
import axios from "axios";
import { useEffect, useState } from "react";

const API_BASE_URL = "http://localhost:8000/api/betlehulu";

const ProtectedRoute = ({ children, renderHeader = false }) => {
  const token = localStorage.getItem("token");
  const location = useLocation();
  const [isValidToken, setIsValidToken] = useState(null);
  const allowedPaths = ["/", "/LandlordRegister", "/login"];
  const isAllowedPath = allowedPaths.includes(location.pathname);

  useEffect(() => {
    const validateToken = async () => {
      if (isAllowedPath) {
        setIsValidToken(true); // no need to validate if the path is allowed
        return;
      }

      if (!token) {
        setIsValidToken(false);
        return;
      }

      try {
        await axios.get(`${API_BASE_URL}/User/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setIsValidToken(true);
      } catch (error) {
        localStorage.removeItem("token");
        setIsValidToken(false);
      }
    };

    validateToken();
  }, [token, isAllowedPath]);

  if (isValidToken === null) {
    return <div className="text-center mt-4">Loading...</div>;
  }

  if (isValidToken === false) {
    return <Navigate to="/login" replace />;
  }

  return renderHeader ? (
    <>
      <Header />
      {children}
    </>
  ) : (
    children
  );
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  renderHeader: PropTypes.bool,
};

export default ProtectedRoute;
