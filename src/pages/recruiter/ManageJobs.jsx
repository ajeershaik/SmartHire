import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import recruiterJobs from "../../data/recruiterJobs";
import recruiterMenu from "../../constants/recruiterMenu";

function ManageJobs() {
  return (
    <DashboardLayout menuItems={recruiterMenu}>

      <h2 className="mb-4">Manage Jobs</h2>

      <div className="row">

        {recruiterJobs.map((job) => (

          <div
            key={job.id}
            className="col-md-6 mb-4"
          >

            <div className="card shadow-sm border-0">

              <div className="card-body">

                <h5>{job.title}</h5>

                <p>📍 {job.location}</p>

                <p>👥 Applicants: {job.applicants}</p>

                <span
                  className={`badge ${
                    job.status === "Open"
                      ? "bg-success"
                      : "bg-danger"
                  }`}
                >
                  {job.status}
                </span>

                <div className="mt-3 d-flex gap-2">

                  <Link
                    to={`/recruiter/edit-job/${job.id}`}
                    className="btn btn-warning"
                  >
                    Edit
                  </Link>

                  <button className="btn btn-danger">
                    Delete
                  </button>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </DashboardLayout>
  );
}

export default ManageJobs;