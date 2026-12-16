import { useEffect } from "react"
import { Outlet, useNavigate } from "react-router-dom"
import Sidebar from "../components/Sidebar/Sidebar";
import focalXLogo from "../assets/img/logo.svg";
import { FiPackage } from "react-icons/fi";
import { BsBookmark } from "react-icons/bs";
import productsIcon from "../assets/img/Vector (2).svg"
import"./Root.css"
const sidebarItems = [
  {
    content: "Products",
    route: "/dashboard",
    icon: <img src={productsIcon} alt=""  />,
  },
  {
    content: "Favorites",
    route: "/",
    icon: <BsBookmark />,
  },
  {
    content: "order list",
    route: "/",
    icon: <BsBookmark />,
  },
];
const Root = () => {
  const userName = localStorage.getItem("userName")! ;
const userImage = localStorage.getItem("userImage") || "";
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
    
    <div className="dashboard-layout ">
    <div className="sidebar-container">
      <Sidebar
        logo={focalXLogo}
        userName={userName}
        userImage={userImage}
        onLogout={logOut}
        items={sidebarItems}
      />
    </div>

    <main className="dashboard-content">
      <Outlet />
    </main>
  </div>
   
  
  )
}

export default Root
