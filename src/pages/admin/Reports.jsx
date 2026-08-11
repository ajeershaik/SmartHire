import DashboardLayout from "../../layouts/DashboardLayout";
import adminMenu from "../../constants/adminMenu";
import StatCard from "../../components/common/StatCard";
import reports from "../../data/reports";

function Reports() {
  return (
    <DashboardLayout menuItems={adminMenu}>

      <h2 className="mb-4">
        Reports
      </h2>

      <div className="row">

        {reports.map((report) => (

          <div
            key={report.id}
            className="col-md-3"
          >

            <StatCard
              title={report.title}
              value={report.value}
            />

          </div>

        ))}

      </div>

    </DashboardLayout>
  );
}

export default Reports;