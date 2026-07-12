import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";

function RecruiterProfile() {

  const [profile, setProfile] = useState({
    company: "TCS",
    recruiter: "John Smith",
    email: "john@tcs.com",
    phone: "9876543210",
    location: "Hyderabad",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <DashboardLayout>

      <h2 className="mb-4">
        Recruiter Profile
      </h2>

      <div className="card shadow p-4">

        <input
          className="form-control mb-3"
          name="company"
          value={profile.company}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="recruiter"
          value={profile.recruiter}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="email"
          value={profile.email}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="phone"
          value={profile.phone}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="location"
          value={profile.location}
          onChange={handleChange}
        />

        <button className="btn btn-success">
          Save Profile
        </button>

      </div>

    </DashboardLayout>
  );
}

export default RecruiterProfile;