import { Link } from "react-router-dom";

import {
  FaBars,
  FaBell,
  FaMoon,
  FaSun,
  FaUserCircle,
  FaSearch,
} from "react-icons/fa";

import { useSidebar } from "../../context/SidebarContext";
import { useTheme } from "../../context/ThemeContext";

function Navbar() {
  const { toggleSidebar } = useSidebar();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container-fluid">

        {/* Sidebar Toggle */}
        <button
          type="button"
          className="btn btn-outline-light me-3"
          onClick={toggleSidebar}
          aria-label="Toggle Sidebar"
        >
          <FaBars />
        </button>

        {/* Logo */}
        <Link
          className="navbar-brand fw-bold fs-3"
          to="/"
        >
          SmartHire
        </Link>

        {/* Search Bar */}
        <form
          className="d-flex mx-auto"
          style={{ width: "40%" }}
        >
          <div className="input-group">
            <span className="input-group-text">
              <FaSearch />
            </span>

            <input
              type="search"
              className="form-control"
              placeholder="Search Jobs..."
            />
          </div>
        </form>

        {/* Right Side */}
        <div className="d-flex align-items-center gap-4">

          {/* Notification */}
          <div
            className="position-relative"
            style={{ cursor: "pointer" }}
          >
            <FaBell size={22} />

            <span
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            >
              3
            </span>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            title={
              theme === "light"
                ? "Switch to Dark Mode"
                : "Switch to Light Mode"
            }
          >
            {theme === "light"
              ? <FaMoon size={22} />
              : <FaSun size={22} />
            }
          </button>

          {/* Profile Dropdown */}
          <div className="dropdown">

            <button
              type="button"
              className="btn btn-dark dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              <FaUserCircle size={25} />

              <span className="ms-2">
                Ajeer Ahmad
              </span>
            </button>

            <ul className="dropdown-menu dropdown-menu-end">

              <li>
                <Link
                  className="dropdown-item"
                  to="/candidate/profile"
                >
                  Profile
                </Link>
              </li>

              <li>
                <Link
                  className="dropdown-item"
                  to="/login"
                >
                  Logout
                </Link>
              </li>

            </ul>

          </div>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;