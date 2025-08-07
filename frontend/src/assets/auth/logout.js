import api from "../../services/api";
import { useAuth } from "../auth/userauth";
const { logout } = useAuth;
const HandleLogout = async (e, navigate) => {
  e.preventDefault(); // Prevent default link navigation
  e.stopPropagation(); // Prevent event from propagating further

  try {
    const response = await api.get("/signout");

    // Log the backend response
    console.log(response);

    // Clear the JWT cookie on the frontend
    await logout;
    navigate("/");
    console.log("from froned");

    console.log("Logged out successfully");
  } catch (err) {
    console.error("Error during logout:", err);
  }
};

export default HandleLogout;
