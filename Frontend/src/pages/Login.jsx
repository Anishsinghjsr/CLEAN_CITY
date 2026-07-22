import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";


function Login(){

    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");

    const navigate = useNavigate();



    const handleLogin = async(e)=>{

        e.preventDefault();


        try{


            const res = await api.post(
                "/token/",
                {
                    username: username,
                    password: password
                }
            );


            console.log(
                "FULL RESPONSE:",
                res.data
            );


            console.log(
                "ACCESS TOKEN:",
                res.data.access
            );


            // save token

            localStorage.setItem(
                "access",
                res.data.access
            );


            localStorage.setItem(
                "refresh",
                res.data.refresh
            );


            console.log(
                "SAVED TOKEN:",
                localStorage.getItem("access")
            );



            alert("Login Successful");



            navigate("/employee");


        }


        catch(error){


            console.log(
                error.response?.data
            );


            alert("Login Failed");


        }


    };



    return(


        <div className="login-container">


            <form

            className="login-box"

            onSubmit={handleLogin}

            >


                <h1>
                    Clean City Login
                </h1>



                <input

                type="text"

                placeholder="Username"

                value={username}

                onChange={(e)=>
                    setUsername(e.target.value)
                }

                required

                />



                <input

                type="password"

                placeholder="Password"

                value={password}

                onChange={(e)=>
                    setPassword(e.target.value)
                }

                required

                />



                <button type="submit">

                    Login

                </button>



            </form>


        </div>


    );


}


export default Login;
