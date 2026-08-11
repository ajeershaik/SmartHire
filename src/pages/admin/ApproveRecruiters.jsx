import DashboardLayout from "../../layouts/DashboardLayout";
import adminMenu from "../../constants/adminMenu";
import recruiters from "../../data/recruiters";

function ApproveRecruiters() {
  return (
    <DashboardLayout menuItems={adminMenu}>

      <h2 className="mb-4">Approve Recruiters</h2>

      <div className="card shadow">

        <div className="card-body">

          <table className="table table-hover">

            <thead className="table-dark">

              <tr>
                <th>Company</th>
                <th>Recruiter</th>
                <th>Email</th>
                <th>Status</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {recruiters.map((item) => (

                <tr key={item.id}>

                  <td>{item.company}</td>

                  <td>{item.recruiter}</td>

                  <td>{item.email}</td>

                  <td>
                    <span
                      className={`badge ${
                        item.status === "Approved"
                          ? "bg-success"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td>

                    <button className="btn btn-success btn-sm me-2">
                      Approve
                    </button>

                    <button className="btn btn-danger btn-sm">
                      Reject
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

export default ApproveRecruiters;