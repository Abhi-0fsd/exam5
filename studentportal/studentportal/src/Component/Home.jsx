import { Link } from "react-router-dom";
import image from './img/image3.jpg';
import { useEffect, useState } from "react";
import axios from "axios";

function HOME(){
    const[display,setdisplay]=useState([]);
    const[regno,setregno]=useState("");
    const regs=sessionStorage.getItem('regno');
    useEffect(()=>{
        const reg1=regs;
        if(reg1){
            displayApi(reg1);
        }else{
            alert("error");
        }
    },[regs])
    const displayApi=async(reg1)=>{
        try{
            const response=await axios.get(`http://localhost:8080/Display/${reg1}`);
            if(response.data.length ===0){
                alert("your result is not published")
            }
            setdisplay(response.data);
            setregno(response.data[0]);
        }catch(error) {
            alert("backend is not connected");
        }
    }
    return(

        <div className="row">
            <div className="col-6">
                 <img src={image} alt="" width="1510px" height="1000px"/>

            </div>
            <div className="col-5">
                <p style={{marginTop:"120px",marginLeft:"70px"}} className='h4'>Reg:<span className='text-success'>{regno?.regno||"your result is not published"}</span></p>
                <p style={{marginLeft:"70px"}} className='h4'>Name:<span className='text-info'>{regno?.name||"your result is not published"}</span></p>
                <table className='table table-bordered table-primary border border-dark' style={{marginTop:"40px",width:"700px",marginLeft:"70px"}}>
                    <thead>
                        <tr>
                            <th>Register Number</th>
                            <th>Name</th>
                            <th>Subjects</th>
                            <th>Subjectcode</th>
                            <th>Grade</th>
                            <th>Result</th>
                    </tr>
                    </thead>
                    <tbody>
                        
                        {display.map((display,index)=>(
                            <tr key={index}>
                                <td>{display.regno}</td>
                                <td>{display.name}</td>
                                <td>{display.subjects}</td>
                               <td>{display.subjectcode}</td>
                               <td>{display.grade}</td>
        
                             <td>{display.result}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="col-1">
                <Link to="/" className="btn btn-outline-danger">Logout</Link>
            </div>
        </div>

    )
}

export default HOME;