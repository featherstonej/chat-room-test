import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import "./main-menu.css";

const MainMenu = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { authenticated, logout } = useAuth();

  // Adds "active" to the button for the page we're currently on
  const menuClass = (path, extra = "") =>
    `menu-button${extra ? ` ${extra}` : ""}${pathname === path ? " active" : ""}`;

  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [loggedOut, setLoggedOut] = useState(false);

  useEffect(() => {
    if (!loggedOut) return;
    const timer = setTimeout(() => setLoggedOut(false), 5000);
    return () => clearTimeout(timer);
  }, [loggedOut]);

  async function handleAuth() {
    setError("");
    setLoggedOut(false);
    if (!authenticated) {
      navigate("/login");
      return;
    }

    setLoggingOut(true);
    try {
      await logout();
      navigate("/");
      setLoggedOut(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="main-menu">
        <ul className="test">
            <li><button type="button" className={menuClass("/")} aria-current={pathname === "/" ? "page" : undefined} onClick={() => navigate("/")}>Home</button></li>
            <li><button type="button" className={menuClass("/about")} aria-current={pathname === "/about" ? "page" : undefined} onClick={() => navigate("/about")}>About</button></li>
            <li><button type="button" className={menuClass("/contact")} aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => navigate("/contact")}>Contact</button></li>
            <li><button type="button" className={menuClass("/help")} aria-current={pathname === "/help" ? "page" : undefined} onClick={() => navigate("/help")}>Help</button></li>
            <li><button type="button" className={menuClass("/login", "login-button")} onClick={handleAuth} disabled={loggingOut}>{authenticated ? "Logout" : "Login"}</button></li>
        </ul>
        <hr />
        <p role="status">{loggedOut ? "You've been logged out." : ""}</p>
        {error && <p role="alert">{error}</p>}
    </div>
  );
};

export default MainMenu;