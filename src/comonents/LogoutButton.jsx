
import { useNavigate } from "react-router";

export default function LogoutButton() {

    const navigate = useNavigate();

    async function handleLogout() {
        try {
            const response = await fetch(
                "http://localhost/backend/logout.php",
                {
                    method: "POST",
                    credentials: "include"
                }
            );

            const result = await response.json();

            if (result.logout === true) {
                navigate("/", { replace: true });
            }

        } catch (error) {
            console.error("Logout failed:", error);
        }
    }

    return (
        <button onClick={handleLogout} className="sidebar-logout" >
           Logout
        </button>
    );
}
