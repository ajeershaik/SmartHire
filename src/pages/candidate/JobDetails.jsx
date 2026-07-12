import DashboardLayout from "../../layouts/DashboardLayout";

function JobDetails() {
  return (
    <DashboardLayout>

      <div className="card shadow border-0">

        <div className="card-body">

          <h2>Java Backend Developer</h2>

          <h5 className="text-muted">
            TCS • Hyderabad
          </h5>

          <hr />

          <h4>Salary</h4>

          <p>₹8 LPA</p>

          <h4>Experience</h4>

          <p>0 - 2 Years</p>

          <h4>Job Type</h4>

          <p>Full Time</p>

          <h4>Description</h4>

          <p>
            Looking for Java Developers with knowledge of
            Spring Boot, REST APIs and MySQL.
          </p>

          <h4>Skills Required</h4>

          <ul>

            <li>Java</li>

            <li>Spring Boot</li>

            <li>MySQL</li>

            <li>Git</li>

            <li>REST API</li>

          </ul>

          <button className="btn btn-success">
            Apply Now
          </button>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default JobDetails;