import { useEffect, useState } from "react"
import Form from "../../components/AuthForm/Form"
import type { InputInterface, LoginInterface } from "../../interfaces"
import { Link, useNavigate } from "react-router-dom"
import { Alert, Card } from "react-bootstrap"
import focalXLogo from "../../assets/img/logo.svg";
import AuthHeader from "../../components/AuthHeader/AuthHeader"
import "./LoginPage.css"


const LoginPage = () => {
    const [data, setData] = useState<LoginInterface>({
        email :"",
        password :""
    })
    const [errorMessage, setError] = useState("");

    const navigate = useNavigate()
    useEffect(()=> {
        if (data.email !== "" && data.password !== "") {
        fetch("https://dashboard-back-api.wasmer.app/api/login",
            {method: "POST",
                headers: {
                    "Accept":"application/json",
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(data)
            }        )
            .then(res => res.json())
          
            .then(res =>{ 
                // console.log(res)
                 if (res.token) {
                localStorage.setItem("token", `Bearer ${res.token}`)
          localStorage.setItem("userName", res.user.user_name);
          localStorage.setItem("userImage", res.user.profile_image || "");
            navigate("/dashboard")}
        else {
      setError(res.msg)
      console.log(errorMessage)
    }})
            .catch(error => {console.log(error)
                  setError(error.message);
                  console.log(errorMessage)
            })


     
}},[data])
   const inputs: Array<InputInterface> = [
    {
        type: "email",
        name: "email",
        placeholder: "Enter your email",
        label: "Email"
    },
    {
        type: "password",
        name: "password",
        placeholder: "Enter your password",
        label: "Password"
    }
]
   return (
    <Card className="auth-card-login w-100 border-0">
        <Card.Body className="auth-card-body-login">

            <AuthHeader
                title="SIGN IN"
                description="Enter your credentials to access your account"
                focalXLogo={focalXLogo}
                className="login-header"
            />

            <Form<LoginInterface>
                inputs={inputs}
                submitTitle="SIGN IN"
                setData={setData}
                errorMessage={errorMessage}
                 onCloseError={() => setError("")}
            />
    

            <p className="text-center mt-4 mb-0">
                Don’t have an account?
                <Link className="auth-link" to="/register"> Create one</Link>
            </p>

        </Card.Body>
    </Card>
)
  
}

export default LoginPage
