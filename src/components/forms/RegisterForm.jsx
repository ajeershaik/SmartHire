import { useState } from "react";
import { Link } from "react-router-dom";

import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";

function RegisterForm() {

    const [role,setRole]=useState("candidate");

    return(

<Card>

<h2 className="text-center mb-4">

Create Account

</h2>

<div className="mb-3">

<label className="form-label">

Register As

</label>

<select
className="form-select"
value={role}
onChange={(e)=>setRole(e.target.value)}
>

<option value="candidate">

Candidate

</option>

<option value="recruiter">

Recruiter

</option>

</select>

</div>

<Input
label="Full Name"
placeholder="Enter Full Name"
/>

<Input
label="Email"
type="email"
placeholder="Enter Email"
/>

<Input
label="Phone Number"
placeholder="Enter Phone Number"
/>

<Input
label="Password"
type="password"
placeholder="Create Password"
/>

<Input
label="Confirm Password"
type="password"
placeholder="Confirm Password"
/>

{
role==="candidate" && (

<Input

label="Skills"

placeholder="Java, Spring Boot, React"

/>

)
}

{
role==="recruiter" && (

<Input

label="Company Name"

placeholder="Enter Company Name"

/>

)
}

<Button

className="w-100"

>

Register

</Button>

<div className="text-center mt-3">

Already have an account?

<Link to="/login">

 Login

</Link>

</div>

</Card>

    );

}

export default RegisterForm;