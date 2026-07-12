import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/common/StatCard";

function RecruiterDashboard() {

  return (

    <DashboardLayout>

      <h2 className="mb-4">
        Recruiter Dashboard
      </h2>

      <div className="row">

        <div className="col-md-3">
          <StatCard
            title="Jobs Posted"
            value="15"
          />
        </div>

        <div className="col-md-3">
          <StatCard
            title="Applications"
            value="120"
          />
        </div>

        <div className="col-md-3">
          <StatCard
            title="Interviews"
            value="18"
          />
        </div>

        <div className="col-md-3">
          <StatCard
            title="Selected"
            value="7"
          />
        </div>

      </div>

    </DashboardLayout>

  );

}

export default RecruiterDashboard;