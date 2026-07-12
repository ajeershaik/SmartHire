import MainLayout from "../../layouts/MainLayout";
import LoginForm from "../../components/forms/LoginForm";

function Login() {
    return (
        <MainLayout>
            <div
                className="d-flex justify-content-center align-items-center"
                style={{ minHeight: "80vh" }}
            >
                <div className="col-md-5">
                    <LoginForm />
                </div>
            </div>
        </MainLayout>
    );
}

export default Login;