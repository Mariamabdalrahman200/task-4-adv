import { useEffect, useState } from "react"
import Form from "../../components/AuthForm/Form"
import type { InputInterface, RegisterInterface } from "../../interfaces"
import { Link, useNavigate } from "react-router-dom"
import { Card } from "react-bootstrap"
import focalXLogo from "../../assets/img/logo.svg";
import AuthHeader from "../../components/AuthHeader/AuthHeader"
import "./RegisterPage.css"
 
const RegisterPage = () => {
    const [data, setData]= useState<RegisterInterface>({
    first_name:"",
    last_name:"",
    user_name:"",
    email:"",
    password:"",
    password_confirmation:"",
    profile_image:null,


})
 const [errorMessage, setError] = useState("");
const inputs :Array<InputInterface>=[
        {
            type: "text",
            name: "first_name",
            placeholder:"First Name",
            label: "Name",
            colMd:6
        },
        {
            type: "text",
            name: "last_name",
            placeholder:"Last Name",
            colMd:6
        },
           {
            type: "email",
            name: "email",
            placeholder:"Enter your email",
            label:"Email"
        },
          {
            type: "password",
            name: "password",
            placeholder:"Enter password",
              label:"Password",
            colMd:6
        },
        {
            type: "password",
            name: "password_confirmation",
            placeholder:"Re-enter your password",
            colMd:6
        },
{
            type: "file",
            name: "profile_image",
            placeholder:"Re-enter your password",
            label:"Profile Image"
        }

    ]
    const navigate = useNavigate()
    useEffect(()=>{
        if(data.email != ""){
            setError("");
          const formData= new FormData()
          const fullName = `${data.first_name} ${data.last_name}`.trim()
          formData.append("first_name", data.first_name)
          formData.append("last_name", data.last_name)
          formData.append("user_name", fullName)
          formData.append("email", data.email)
          formData.append("password", data.password)
          formData.append("password_confirmation", data.password_confirmation)
          if(data.profile_image){
            formData.append("profile_image", data.profile_image)
          }
             fetch("https://dashboard-back-api.wasmer.app/api/register",
            {method: "POST",
                headers: {
                    "Accept":"application/json"
                },
                body:formData
            }        )
            .then(res => res.json())
          
            .then(res =>{ 
                console.log(res)
                 if (res.data?.token) {
                localStorage.setItem("token", `Bearer ${res.data.token}`)
          localStorage.setItem("userName", res.data.user.user_name);
          localStorage.setItem("userImage", res.data.user.profile_image || "");
            navigate("/dashboard")}
        else {
      const firstField = Object.keys(res.errors)[0];
      setError(res.errors[firstField][0]);
      console.log(errorMessage)
    }})
            .catch(error => {console.log(error)
                  setError(error.message);
                  console.log(errorMessage)
            })


        }
    },[data])
  return (
    
    <Card className="auth-card-register w-100 border-0">
        <Card.Body className="auth-card-body-register" >

            <AuthHeader
    title="SIGN UP"
    description="Fill in the following fields to create an account."
    focalXLogo={focalXLogo}
    className="register-header"
/>

            <Form<RegisterInterface>
                inputs={inputs}
                submitTitle="SIGN UP"
                setData={setData}
                errorMessage={errorMessage}
                 onCloseError={() => setError("")}
            />

            <p className="text-center register-footer mb-0">
                Do you have an account?
                <Link className="auth-link" to="/"> Sign in</Link>
            </p>

        </Card.Body>
    </Card>
  )
}

export default RegisterPage
