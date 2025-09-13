import { useState } from 'react';
import image from './img/image.jpg'
import axios from "axios";                                                                                        
import { Link, useNavigate } from 'react-router-dom';
function Register(){
    const [regno,setregno]=useState("");
    const [name,setname]=useState("");
    const [password,setpassword]=useState("");
    const [year,setyear]=useState("");
    const [college,setcollege]=useState("");
    const navigate=useNavigate();
    const registerhandling=async()=>{
        const register={
            regno,name,password,year,college
        }
        try{
          const response=await axios.post("http://localhost:8080/register",register);
          console.log(response.data);
          if(response.data){
            alert ("Registration is successfully")
            navigate("/");  
        }

        }catch (error) {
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
                <p className="text-center h4 mt-2"><b>Student register</b></p>
                <input value={regno} onChange={(event)=>setregno(event.target.value)} className="form-control  mt-2"type="number" placeholder="Enter your reg no"></input>
                <input value={name} onChange={(event)=>setname(event.target.value)}className="form-control  mt-2" type="text" placeholder="Enter your name"></input>
                <input value={password} onChange={(event)=>setpassword(event.target.value)}className="form-control  mt-2" type="password" placeholder="Enter your password"></input>
                <input value={year} onChange={(event)=>setyear(event.target.value)}className="form-control  mt-2" type="number" placeholder="Enter your year"></input> 
                <input value={college} onChange={(event)=>setcollege(event.target.value)}className="form-control  mt-2"type="text" placeholder="Enter your college"></input>
                <button className="btn btn-primary mt-3 w-100" onClick={registerhandling}>Register</button>
                <p className="mt-3 text-center">Do you have an account?<Link to="/" className="btn btn-outline-success ms-1">Login</Link></p>
            </div>

        </div>
            </div>
            )
    
}
export default Register;