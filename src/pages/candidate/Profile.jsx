import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";

function Profile() {

  const [profile, setProfile] = useState({
    fullName: "Ajeer Ahmad",
    email: "ajeer@gmail.com",
    phone: "9876543210",
    skills: "Java, Spring Boot, React",
    experience: "Fresher",
    education: "B.Tech CSE"
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    alert("Profile Updated Successfully");
  };

  return (
    <DashboardLayout>

      <h2 className="mb-4">My Profile</h2>

      <div className="card shadow p-4">

        <div className="row">

          <div className="col-md-6 mb-3">
            <label>Full Name</label>
            <input
              className="form-control"
              name="fullName"
              value={profile.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Email</label>
            <input
              className="form-control"
              name="email"
              value={profile.email}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Phone</label>
            <input
              className="form-control"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6 mb-3">
            <label>Experience</label>
            <input
              className="form-control"
              name="experience"
              value={profile.experience}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-12 mb-3">
            <label>Skills</label>
            <input
              className="form-control"
              name="skills"
              value={profile.skills}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-12 mb-3">
            <label>Education</label>
            <input
              className="form-control"
              name="education"
              value={profile.education}
              onChange={handleChange}
            />
          </div>

        </div>

        <button
          className="btn btn-primary"
          onClick={handleSave}
        >
          Save Changes
        </button>

      </div>

    </DashboardLayout>
  );
}

export default Profile;