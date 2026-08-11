import DashboardLayout from "../../layouts/DashboardLayout";
import adminMenu from "../../constants/adminMenu";
import StatCard from "../../components/common/StatCard";
import adminStats from "../../data/adminStats";
import BarChartComponent from "../../components/charts/BarChartComponent";
import PieChartComponent from "../../components/charts/PieChartComponent";
import LineChartComponent from "../../components/charts/LineChartComponent";
import {
    FaUsers,
    FaBriefcase,
    FaUserTie,
    FaFileAlt,
} from "react-icons/fa";

import {
  monthlyJobs,
  userDistribution,
  monthlyApplications,
} from "../../data/chartData";

function AdminDashboard() {
  return (
    <DashboardLayout menuItems={adminMenu}>
      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row">

{
adminStats.map((stat)=>{

let icon;
let color;

switch(stat.title){

case "Total Users":

icon=<FaUsers/>;

color="#0d6efd";

break;

case "Recruiters":

icon=<FaUserTie/>;

color="#198754";

break;

case "Jobs Posted":

icon=<FaBriefcase/>;

color="#ffc107";

break;

default:

icon=<FaFileAlt/>;

color="#dc3545";

}

return(

<div
className="col-lg-3 col-md-6"
key={stat.id}
>

<StatCard

title={stat.title}

value={stat.value}

icon={icon}

color={color}

/>

<div className="row mt-4">

  <div className="col-lg-6 mb-4">
    <div className="card shadow p-3">
      <h5>Monthly Jobs</h5>
      <BarChartComponent data={monthlyJobs} />
    </div>
  </div>

  <div className="col-lg-6 mb-4">
    <div className="card shadow p-3">
      <h5>User Distribution</h5>
      <PieChartComponent data={userDistribution} />
    </div>
  </div>

</div>

<div className="card shadow p-3 mt-3">
  <h5>Applications Trend</h5>
  <LineChartComponent data={monthlyApplications} />
</div>

</div>

);

})

}

</div>
    </DashboardLayout>
  );
}

export default AdminDashboard;