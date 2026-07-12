import DashboardLayout from "../../layouts/DashboardLayout";
import applicants from "../../data/applicants";

function Applicants() {
  return (
    <DashboardLayout>

      <h2 className="mb-4">
        Applicants
      </h2>

      <div className="table-responsive">

        <table className="table table-bordered table-hover">

          <thead className="table-dark">

            <tr>

              <th>Name</th>

              <th>Applied For</th>

              <th>Skills</th>

              <th>Status</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {applicants.map((candidate) => (

              <tr key={candidate.id}>

                <td>{candidate.name}</td>

                <td>{candidate.job}</td>

                <td>{candidate.skills}</td>

                <td>{candidate.status}</td>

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

    </DashboardLayout>
  );
}

export default Applicants;