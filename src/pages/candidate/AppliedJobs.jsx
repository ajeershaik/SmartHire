import DashboardLayout from "../../layouts/DashboardLayout";
import applications from "../../data/applications";
import ApplicationCard from "../../components/common/ApplicationCard";

function AppliedJobs() {
  return (
    <DashboardLayout>

      <h2 className="mb-4">
        Applied Jobs
      </h2>

      {applications.map((application) => (

        <ApplicationCard
          key={application.id}
          application={application}
        />

      ))}

    </DashboardLayout>
  );
}

export default AppliedJobs;