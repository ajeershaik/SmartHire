import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import adminMenu from "../../constants/adminMenu";

function Settings() {

  const [settings, setSettings] = useState({
    emailNotifications: true,
    interviewReminder: true,
    maintenanceMode: false,
  });

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.checked,
    });
  };

  return (
    <DashboardLayout menuItems={adminMenu}>

      <h2 className="mb-4">
        Settings
      </h2>

      <div className="card shadow p-4">

        <div className="form-check form-switch mb-3">

          <input
            className="form-check-input"
            type="checkbox"
            name="emailNotifications"
            checked={settings.emailNotifications}
            onChange={handleChange}
          />

          <label className="form-check-label">
            Email Notifications
          </label>

        </div>

        <div className="form-check form-switch mb-3">

          <input
            className="form-check-input"
            type="checkbox"
            name="interviewReminder"
            checked={settings.interviewReminder}
            onChange={handleChange}
          />

          <label className="form-check-label">
            Interview Reminders
          </label>

        </div>

        <div className="form-check form-switch mb-4">

          <input
            className="form-check-input"
            type="checkbox"
            name="maintenanceMode"
            checked={settings.maintenanceMode}
            onChange={handleChange}
          />

          <label className="form-check-label">
            Maintenance Mode
          </label>

        </div>

        <button className="btn btn-primary">
          Save Settings
        </button>

      </div>

    </DashboardLayout>
  );
}

export default Settings;