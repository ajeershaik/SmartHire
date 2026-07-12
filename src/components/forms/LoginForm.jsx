import { useState } from "react";
import { Link } from "react-router-dom";

import Card from "../ui/Card";
import Button from "../ui/Button";
import Input from "../ui/Input";

function LoginForm() {

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [showPassword,setShowPassword]=useState(false);
    const [remember,setRemember]=useState(false);

    const handleSubmit=(e)=>{

        e.preventDefault();

        console.log({
            email,
            password,
            remember
        });

    }

    return(

<Card>

<h2 className="text-center mb-2">

Welcome Back!

</h2>

<p className="text-center text-muted mb-4">

Login to your SmartHire account

</p>

<form onSubmit={handleSubmit}>

<Input

label="Email"

type="email"

placeholder="Enter email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>

<Input

label="Password"

type={showPassword ? "text":"password"}

placeholder="Enter password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>

<div className="d-flex justify-content-between align-items-center mb-3">

<div>

<input

type="checkbox"

checked={remember}

onChange={(e)=>setRemember(e.target.checked)}

/>

<span className="ms-2">

Remember Me

</span>

</div>

<button

type="button"

className="btn btn-link p-0"

onClick={()=>setShowPassword(!showPassword)}

>

{showPassword ? "Hide Password":"Show Password"}

</button>

</div>

<div className="text-end mb-3">

<Link to="/forgot-password">

Forgot Password?

</Link>

</div>

<Button

type="submit"

variant="primary"

className="w-100"

>

Login

</Button>

<div className="text-center mt-3">

Don't have an account?

<Link to="/register">

{" "}Register

</Link>

</div>

</form>

</Card>

    );

}

export default LoginForm;