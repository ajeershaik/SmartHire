import DashboardLayout from "../../layouts/DashboardLayout";

function ScheduleInterview() {
  return (
    <DashboardLayout>

      <h2 className="mb-4">
        Schedule Interview
      </h2>

      <div className="card shadow p-4">

        <input
          className="form-control mb-3"
          placeholder="Candidate Name"
        />

        <input
          className="form-control mb-3"
          placeholder="Job Role"
        />

        <input
          type="date"
          className="form-control mb-3"
        />

        <input
          type="time"
          className="form-control mb-3"
        />

        <button className="btn btn-primary">
          Schedule Interview
        </button>

      </div>

    </DashboardLayout>
  );
}

export default ScheduleInterview;