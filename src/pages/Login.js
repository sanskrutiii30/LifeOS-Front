import {useState} from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function Login(){

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async() =>{

        try {
            const res = await api.post("/auth/login",{email,password});

            const token = res.data.data.token;

            if (!token) {
                alert("Token not received");
                 return;
            }

            localStorage.setItem("token", token);

            console.log("TOKEN:", res.data);

            alert("Login Successful");
            Navigate("/dashboard")

        } catch (err) {
            alert(err.response?.data?.message || "error");
        }
    };
    return(
        <div>
            <h2>Login</h2>
            <input placeholder="Email"
            value={email}
            onChange = {(e) => setEmail(e.target.value)}/>

            <input placeholder="Password"
            type="password"
            value={password}
            onChange = {(e) => setPassword(e.target.value)} />

            <button  onClick={handleLogin}>Login</button>
            <p>Don't have account ? 
                <span
                style={{ color: "blue", cursor: "pointer" }}
                onClick={()=> Navigate("/register")}>
                    {""}Register
                </span>
              </p>
        </div>
    );

}
export default Login;



