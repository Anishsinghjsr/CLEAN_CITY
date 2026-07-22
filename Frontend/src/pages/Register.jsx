import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import "./Register.css";


function Register(){


    const [username,setUsername] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const navigate = useNavigate();



    const handleRegister = async(e)=>{

        e.preventDefault();


        try{


            await api.post("register/",{

                username,
                email,
                password

            });



            alert("Registration Successful");


            navigate("/");


        }
        catch(error){


            console.log(error.response?.data);

            alert("Registration Failed");


        }


    };



    return(


        <div className="register-page">


            <div className="register-card">



                <div className="register-logo">

                    🧹

                </div>



                <h2>

                    Create Account

                </h2>


                <p>

                    Join City Clean System

                </p>




                <form onSubmit={handleRegister}>


                    <input

                    type="text"

                    placeholder="Username"

                    value={username}

                    onChange={(e)=>setUsername(e.target.value)}

                    />




                    <input

                    type="email"

                    placeholder="Email"

                    value={email}

                    onChange={(e)=>setEmail(e.target.value)}

                    />





                    <input

                    type="password"

                    placeholder="Password"

                    value={password}

                    onChange={(e)=>setPassword(e.target.value)}

                    />





                    <button type="submit">

                        Register

                    </button>



                </form>



            </div>



        </div>


    );


}


export default Register;