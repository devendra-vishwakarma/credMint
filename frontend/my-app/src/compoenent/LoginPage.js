import React from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const LoginPage = () => {

    const navigate=useNavigate();
    const handleSubmit= async(e)=>{
        e.preventDefault();
       const data={
        email: e.target[0].value,
        password: e.target[1].value
       }
       console.log(data);

       fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
     }).then(response => response.json())
       .then(data => {
       if(data){
        localStorage.setItem('accessToken',data.accessToken);
        localStorage.setItem('userId',data.userId);
       }
       navigate('/dashboard')  
       })
       .catch((error) => {
        console.error('Error:', error);
       });
    }
  return (
     <>
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",marginTop:"10rem"}}>
         <form onSubmit={handleSubmit}>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Email address</label>
    <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
    <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div class="mb-3">
    <label for="exampleInputPassword1" class="form-label">Password</label>
    <input type="password" class="form-control" id="exampleInputPassword1"/>
  </div>
  <div class="mb-3 form-check">
    <input type="checkbox" class="form-check-input" id="exampleCheck1"/>
    <label class="form-check-label" for="exampleCheck1">Check me out</label>
  </div>
  <button type="submit" class="btn btn-primary">Submit</button>
</form>
    </div>
     </>
  )
}

export default LoginPage