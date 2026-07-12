import { Link } from "react-router-dom";
function JobCard({ job }) {

    return (

        <div className="card shadow-sm border-0 h-100">

            <div className="card-body">

                <h5>{job.title}</h5>

                <h6 className="text-muted">
                    {job.company}
                </h6>

                <p>📍 {job.location}</p>

                <p>💰 {job.salary}</p>

                <span className="badge bg-primary">
                    {job.type}
                </span>

                <br />
                <br />

                <div className="mt-3 d-flex gap-2">

                    <Link
                        to="/candidate/job-details"
                        className="btn btn-primary"
                    >
                        View Details
                    </Link>

                    <button className="btn btn-success">
                        Apply
                    </button>

                </div>

            </div>

        </div>

    );
}

export default JobCard;