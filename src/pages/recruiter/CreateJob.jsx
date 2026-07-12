import DashboardLayout from "../../layouts/DashboardLayout";
import recruiterMenu from "../../constants/recruiterMenu";

function CreateJob() {

  return (

    <DashboardLayout menuItems={recruiterMenu}>

      <h2>Create Job</h2>

      <div className="card shadow p-4">

        <input
          className="form-control mb-3"
          placeholder="Job Title"
        />

        <input
          className="form-control mb-3"
          placeholder="Company"
        />

        <input
          className="form-control mb-3"
          placeholder="Location"
        />

        <input
          className="form-control mb-3"
          placeholder="Salary"
        />

        <textarea
          className="form-control mb-3"
          rows="5"
          placeholder="Job Description"
        />

        <button className="btn btn-success">
          Post Job
        </button>

      </div>

    </DashboardLayout>

  );

}

export default CreateJob;