import { useForm } from "react-hook-form";

function LoginForm() {

    const {
        register,
        handleSubmit,
        formState:{errors}
    } = useForm();

    const onSubmit=(data)=>{
        console.log(data);
    }

    return(

<form onSubmit={handleSubmit(onSubmit)}>

<div className="mb-3">

<label>Email</label>

<input
className="form-control"
type="email"
placeholder="Enter Email"

{...register("email",{
required:"Email is required"
})}
/>

<p className="text-danger">

{errors.email?.message}

</p>

</div>

<div className="mb-3">

<label>Password</label>

<input
className="form-control"
type="password"
placeholder="Enter Password"

{...register("password",{
required:"Password is required"
})}
/>

<p className="text-danger">

{errors.password?.message}

</p>

</div>

<button
className="btn btn-primary w-100">

Login

</button>

</form>

    );

}

export default LoginForm;