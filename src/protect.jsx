// components/ProtectedRoute.js
import { Navigate } from "react-router-dom";
import { getStorageValue } from "./interceptor/local.js";

const ProtectedRoute = ({ children }) => {
    const token = getStorageValue("accessToken");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
