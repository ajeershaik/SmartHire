import DashboardLayout from "../../layouts/DashboardLayout";
import adminMenu from "../../constants/adminMenu";
import users from "../../data/users";

function ManageUsers() {
  return (
    <DashboardLayout menuItems={adminMenu}>

      <h2 className="mb-4">
        Manage Users
      </h2>

      <div className="card shadow">

        <div className="card-body">

          <table className="table table-hover">

            <thead className="table-dark">

              <tr>

                <th>ID</th>

                <th>Name</th>

                <th>Role</th>

                <th>Email</th>

                <th>Status</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {users.map((user) => (

                <tr key={user.id}>

                  <td>{user.id}</td>

                  <td>{user.name}</td>

                  <td>{user.role}</td>

                  <td>{user.email}</td>

                  <td>

                    <span
                      className={`badge ${
                        user.status === "Active"
                          ? "bg-success"
                          : "bg-danger"
                      }`}
                    >
                      {user.status}
                    </span>

                  </td>

                  <td>

                    <button className="btn btn-warning btn-sm me-2">
                      Edit
                    </button>

                    <button className="btn btn-danger btn-sm">
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default ManageUsers;