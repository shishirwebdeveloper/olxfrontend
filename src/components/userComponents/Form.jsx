import { useState } from "react";
import axios from "axios";
const Form = ()=>{

    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [age,setAge] = useState('');
    const [city,setCity] = useState('');
    
    const submit = async ()=>{
        console.log(name,email,password,age,city);
        try {
             const response = await axios.post('http://localhost:8000/api/v1/users/signup',
            {
             name:name,
             email:email,
             password:password,
             age:age,
             city:city
            })
            console.log(response.data)
        } catch (error) {
            console.log(error)
        } 
       
    }


    return <>
    
    <h2>User Registration</h2>
    Name <input type="text" onChange={(e)=>setName(e.target.value)}/><br/>
    Email <input type="text" onChange={(e)=>setEmail(e.target.value)}/><br/>
    Password <input type="text" onChange={(e)=>setPassword(e.target.value)}/><br/>
    Age <input type="text" onChange={(e)=>setAge(e.target.value)}/><br/>
    City <input type="text" onChange={(e)=>setCity(e.target.value)}/><br/><br/>


    <button onClick={submit}>Submit</button>
    <br/> 
    </>
}

export default Form;