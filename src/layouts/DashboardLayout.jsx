import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";

function DashboardLayout({ children, menuItems }) {
  return (
    <>
      <Navbar />

      <div className="d-flex">

        <Sidebar menuItems={menuItems} />

        <main
          className="flex-grow-1 p-4 bg-light"
          style={{ minHeight: "100vh" }}
        >
          {children}
        </main>

      </div>
    </>
  );
}

export default DashboardLayout;