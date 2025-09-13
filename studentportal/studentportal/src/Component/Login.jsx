import { useEffect, useState } from "react";
import image from './img/image.jpg'
import axios from "axios"; 

import { Link, useNavigate } from "react-router-dom";
function Login(){

            const [regno,setregno]=useState("");
            const [password,setpassword]=useState("");
            const navigate=useNavigate();
            useEffect(()=>{
                sessionStorage.clear();
            
            },[])
            const loginhandling=async()=>{
                const login={
                    regno,password
            }
            try{
               const response=await axios.post("http://localhost:8080/login",login);
          console.log(response.data);
          if(response.data==="Login successfully"){
            alert("Login is successfully")
            navigate("/home");  
            sessionStorage.setItem('regno',regno);//=>data
            }
            else{
                alert("Login is failed")
                navigate("/register");
            }
            }catch(error) {
                alert("backend is not connected")
            }
    
}
return(
    <div className="row">
        <div className="col-6"> 
            <img src={image} alt="" width="5000px" height="1000px"/>
        </div>
        <div className="col-6">
            <div className="form-group bg-white rounded shadow p-3" style={{width:"350px",marginTop:"100px"}}>
                <p className="text-center h4 mt-2"><b>Student Login Form</b></p>
                <input value={regno} onChange={(event)=>setregno(event.target.value)} className="form-control  mt-2"type="number" placeholder="Enter your regno"></input>
                <input value={password} onChange={(event)=>setpassword(event.target.value)}className="form-control  mt-2" type="password" placeholder="Enter your password"></input>
                <button className="btn btn-primary mt-3 w-100" onClick={loginhandling}>Login</button>
                <p className="mt-3 text-center">Do you have an account?<Link to="/register"className="btn btn-outline-success ms-1">Register</Link></p>
            </div>

        </div>
            </div>
            )
    

    

        }
export default Login;