import MainLayout from "../../layouts/MainLayout";
import LoginForm from "../../components/forms/LoginForm";

function Login(){

return(

<MainLayout>

<div className="row justify-content-center">

<div className="col-md-5">

<div className="card shadow p-4">

<h2 className="text-center mb-4">

Login

</h2>

<LoginForm/>

</div>

</div>

</div>

</MainLayout>

);

}

export default Login;