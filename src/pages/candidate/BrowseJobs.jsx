import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import JobCard from "../../components/common/JobCard";
import jobs from "../../data/jobs";

function BrowseJobs() {

    const [searchTerm, setSearchTerm] = useState("");

    const filteredJobs = jobs.filter((job) =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <DashboardLayout>

            <h2 className="mb-4">Browse Jobs</h2>

            <input
                type="text"
                className="form-control mb-4"
                placeholder="Search jobs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="row">

                {filteredJobs.map((job) => (

                    <div
                        key={job.id}
                        className="col-md-6 mb-4"
                    >

                        <JobCard job={job} />

                    </div>

                ))}

            </div>

        </DashboardLayout>
    );
}

export default BrowseJobs;