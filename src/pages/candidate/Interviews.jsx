import DashboardLayout from "../../layouts/DashboardLayout";
import interviews from "../../data/interviews";

function Interviews() {
  return (
    <DashboardLayout>

      <h2 className="mb-4">Upcoming Interviews</h2>

      <div className="row">

        {interviews.map((interview) => (

          <div
            key={interview.id}
            className="col-md-6 mb-4"
          >

            <div className="card shadow-sm border-0">

              <div className="card-body">

                <h5>{interview.company}</h5>

                <p>
                  <strong>Role :</strong> {interview.role}
                </p>

                <p>
                  <strong>Date :</strong> {interview.date}
                </p>

                <p>
                  <strong>Time :</strong> {interview.time}
                </p>

                <button className="btn btn-primary">
                  Join Interview
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </DashboardLayout>
  );
}

export default Interviews;