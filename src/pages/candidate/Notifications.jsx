import DashboardLayout from "../../layouts/DashboardLayout";
import notifications from "../../data/notifications";

function Notifications() {

  return (

    <DashboardLayout>

      <h2 className="mb-4">
        Notifications
      </h2>

      {
        notifications.map((notification)=>(

          <div
            key={notification.id}
            className="card mb-3 shadow-sm"
          >

            <div className="card-body">

              <h6>
                {notification.message}
              </h6>

              <small className="text-muted">
                {notification.time}
              </small>

            </div>

          </div>

        ))
      }

    </DashboardLayout>

  );

}

export default Notifications;