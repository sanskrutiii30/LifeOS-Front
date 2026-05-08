import {useState} from "react";
import api from "../api/api";


function register(){

    const [name , setName]= useState("");
    const[ email, setrEmail] = useState("");
    const[password, setPass] = useState("");
    
    const handleRegister = async() =>{
        try {
            
            const res = await api.post("/auth/register",{name,email,password} )

             const success = res.data.success

             if(success){
                alert("register successfully");
                window.location.href ='/login'
            }else{
                alert(res.data.message);
            }
                        
        } catch (error) {
             alert(error.response?.data?.message || "error");
        }
    }
    return(
        <div>
            <h2> Register </h2>

            <input placeholder="name"
            value= {name}
            onChange={ (e) => setName(e.target.value)}/>

            <input placeholder="Password"
                type="password"
                value={password}
                 onChange = {(e) => setPass(e.target.value)} />

             <input placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setrEmail(e.target.value)}  />


            <button onClick={handleRegister}> Register </button>

            <p>
            Already have an account ?
            <span 
            style={{color='blue',cursor ='pointer'}}
            onClick={() => navigate("/")}>{""}Login</span>
            </p>
        </div>
    )


}


export default register;