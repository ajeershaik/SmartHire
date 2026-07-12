import { NavLink } from "react-router-dom";

function Sidebar({ menuItems }) {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh",
      }}
    >
      <h3 className="text-center mb-4">
        SmartHire
      </h3>

      {menuItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `d-block text-decoration-none p-2 rounded mb-2 ${
              isActive
                ? "bg-primary text-white"
                : "text-light"
            }`
          }
        >
          {item.name}
        </NavLink>
      ))}
    </div>
  );
}

export default Sidebar;