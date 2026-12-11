import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router-dom"

const Root = () => {
  const navigate = useNavigate()
useEffect(()=>{
  if(!localStorage.getItem("token")){
    navigate("/")
  }

},[])
  const logOut = () : void =>{
    fetch("https://dashboard-back-api.wasmer.app/api/logout", {
      method:"POST",
      headers:{
        "Accept":"application/json",
        "Authorization": localStorage.getItem("token")!
      }
    })
    .then(res => res.json())
    .then(
      
      res => {console.log(res)
        localStorage.removeItem("token")
      navigate("/")
    })
    .catch(err => console.log(err))

  }
  return (
    <>
    <button onClick={logOut}>Logout</button>
      <Outlet />
    </>
  )
}

export default Root
