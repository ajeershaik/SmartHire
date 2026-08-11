import { NavLink } from "react-router-dom";
import "./Sidebar.css";
import { useSidebar } from "../../context/SidebarContext";

import {
  FaHome,
  FaBriefcase,
  FaFileAlt,
  FaUser,
  FaBell,
  FaClipboardList,
  FaCalendarAlt,
} from "react-icons/fa";

function Sidebar({ menuItems }) {

  const { isOpen } = useSidebar();

  const iconMap = {
    Dashboard: <FaHome />,
    "Browse Jobs": <FaBriefcase />,
    "Applied Jobs": <FaClipboardList />,
    Resume: <FaFileAlt />,
    Interviews: <FaCalendarAlt />,
    Notifications: <FaBell />,
    Profile: <FaUser />,

    "Create Job": <FaBriefcase />,
    "Manage Jobs": <FaClipboardList />,
    Applicants: <FaUser />,
    "Schedule Interview": <FaCalendarAlt />,

    "Manage Users": <FaUser />,
    "Approve Recruiters": <FaClipboardList />,
    Reports: <FaFileAlt />,
    Settings: <FaUser />,
  };

  return (
    <aside className={`sidebar ${isOpen ? "" : "collapsed"}`}>

      <h3 className="sidebar-logo">
        SmartHire
      </h3>

      <nav>

        {menuItems.map((item) => (

          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active-link" : ""}`
            }
          >

            <span className="me-3">

              {iconMap[item.name]}

            </span>

            {item.name}

          </NavLink>

        ))}

      </nav>

    </aside>
  );
}

export default Sidebar;