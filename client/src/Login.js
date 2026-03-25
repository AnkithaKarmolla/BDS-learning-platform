import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){

  const [data, setData] = useState({
    phone:"",
    password:""
  });

  const navigate = useNavigate();

  const handleChange = (e)=>{
    setData({...data,[e.target.name]:e.target.value});
  };

  const login = async()=>{

    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      data
    );

    if(res.data.message==="User not found"){
      alert("Account does not exist. Please signup.");
    }
    else if(res.data.message==="Wrong password"){
      alert("Incorrect password");
    }
    else{
      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );
      navigate("/dashboard");
    }
  };

  return(
    <div>
      <h2>Login</h2>

      <input
        name="phone"
        placeholder="Phone"
        onChange={handleChange}
      />

      <br/><br/>

      <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <br/><br/>

      <button onClick={login}>Login</button>

      <p>
        Don't have an account?
        <a href="/signup"> Signup</a>
      </p>

    </div>
  );
}

export default Login;
