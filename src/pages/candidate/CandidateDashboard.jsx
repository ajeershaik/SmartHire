import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/common/StatCard";
import JobCard from "../../components/common/JobCard";
import jobs from "../../data/jobs";
import interviews from "../../data/interviews";
import InterviewCard from "../../components/common/InterviewCard";
import candidateMenu from "../../constants/candidateMenu";

function CandidateDashboard() {
  return (
    <DashboardLayout menuItems={candidateMenu}>

      <h2 className="mb-4">Welcome Back 👋</h2>

      <div className="row g-4">

        <div className="col-lg-3 col-md-6">
          <StatCard title="Applied Jobs" value="12" />
        </div>

        <div className="col-lg-3 col-md-6">
          <StatCard title="Available Jobs" value="85" />
        </div>

        <div className="col-lg-3 col-md-6">
          <StatCard title="Interviews" value="3" />
        </div>

        <div className="col-lg-3 col-md-6">
          <StatCard title="Notifications" value="5" />
        </div>

      </div>

      {/* Latest Jobs Section */}

      <hr className="my-5" />

      <h3 className="mb-4">Latest Jobs</h3>

      <div className="row">

        {jobs.map((job) => (

          <div key={job.id} className="col-md-6">

            <JobCard job={job} />

          </div>

        ))}

      </div>

      <hr className="my-5" />

<h3 className="mb-4">
Upcoming Interviews
</h3>

<div className="row">

  {
    interviews.map((interview) => (

      <div
        key={interview.id}
        className="col-md-6"
      >

        <InterviewCard
          interview={interview}
        />

      </div>

    ))
  }

</div>

    </DashboardLayout>
  );
}

export default CandidateDashboard;