import MainLayout from "../../layouts/MainLayout";
import RegisterForm from "../../components/forms/RegisterForm";

function Register() {
  return (
    <MainLayout>
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "80vh" }}
      >
        <div className="col-lg-6 col-md-8">
          <RegisterForm />
        </div>
      </div>
    </MainLayout>
  );
}

export default Register;