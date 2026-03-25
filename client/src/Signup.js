import axios from "axios";
import { useState } from "react";

function Signup(){

  const [data, setData] = useState({
    name:"",
    phone:"",
    password:"",
    role:"student"
  });

  const handleChange = (e)=>{
    setData({...data,[e.target.name]:e.target.value});
  };

  const signup = async()=>{

    try{

      const res = await axios.post(
        "http://127.0.0.1:5000/api/auth/signup",
        data
      );

      if(res.data.message==="User already exists"){
        alert("Account already exists. Please login.");
      }
      else{
        alert("Signup successful. Please login.");
      }

    }catch(err){
      console.log(err);
      alert("Backend not reachable");
    }

  };

  return(
    <div className="container">
      <div className="card">
      <h2>Signup</h2>

      <input name="name" placeholder="Name" onChange={handleChange}/>
      <br/><br/>

      <input name="phone" placeholder="Phone" onChange={handleChange}/>
      <br/><br/>

      <input name="password" type="password" placeholder="Password" onChange={handleChange}/>
      <br/><br/>

      <select name="role" onChange={handleChange}>
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
      </select>

      <br/><br/>

      <button onClick={signup}>Signup</button>

    </div>
    </div>
  );
}

export default Signup;
