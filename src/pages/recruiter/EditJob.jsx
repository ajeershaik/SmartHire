import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import recruiterMenu from "../../constants/recruiterMenu";

function EditJob() {

  const [job, setJob] = useState({
    title: "Java Developer",
    company: "TCS",
    location: "Hyderabad",
    salary: "8 LPA",
    description: "Looking for Spring Boot Developer",
  });

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <DashboardLayout menuItems={recruiterMenu}>

      <h2 className="mb-4">
        Edit Job
      </h2>

      <div className="card shadow p-4">

        <input
          className="form-control mb-3"
          name="title"
          value={job.title}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="company"
          value={job.company}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="location"
          value={job.location}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="salary"
          value={job.salary}
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          rows="5"
          name="description"
          value={job.description}
          onChange={handleChange}
        />

        <button className="btn btn-success">
          Update Job
        </button>

      </div>

    </DashboardLayout>
  );
}

export default EditJob;