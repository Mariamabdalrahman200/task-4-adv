import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'
import { createBrowserRouter, RouterProvider, type LoaderFunctionArgs } from 'react-router-dom'
import AuthPage from './pages/AuthPage.tsx'
import LoginPage from './pages/LoginPage/LoginPage.tsx'
import Root from './pages/Root.tsx'
import DashBoardPage from './pages/dashboard/DashBoardPage.tsx'
import RegisterPage from './pages/RegisterPage/RegisterPage.tsx'
import axios from 'axios'
import AddItemPage from './pages/AddItemPage.tsx'
import EditItemPage from './pages/EditItemPage.tsx'
import ShowItemPage from './pages/showItemPage/ShowItemPage.tsx';
import FavPage from './pages/FavPage.tsx';
import OrderListPage from './pages/OrderListPage.tsx';


export const getItems = async()=>{
 const response = await axios.get("https://dashboard-back-api.wasmer.app/api/items" ,{
    headers :{
      "Accept": "application/json",
      "Authorization":localStorage.getItem("token")
    }
  })
  return response.data
}

async function getItem({ params }: LoaderFunctionArgs) {
  if (params.id) {
    const id: string = params.id
    const response = (await axios.get(`https://dashboard-back-api.wasmer.app/api/items/${id}`,{ 
      headers :{
      "Accept": "application/json",
      "Authorization":localStorage.getItem("token")
    }}
    )).data
    return response
  }
}

const routes = createBrowserRouter([
  {
    path: "/",
    element: <AuthPage />,
    children:[
      { path: "",
    element: <LoginPage />,
  },
    { path: "register",
    element: <RegisterPage />,
  }
    ]
  },
    {
    path: "/dashboard",
    element: <Root />,
      children:[
      { path: "",
    element: <DashBoardPage />,
    loader: getItems
  },
  { path: "add",
    element: <AddItemPage />,
  },
  { path: "edit/:id",
    element: <EditItemPage />,
    loader: getItem
  },
  {
        path: "items/:id",
        element: <ShowItemPage />,
        loader: getItem
      },
     
    ]
  },
     { path: "/favorites",
    element: <FavPage />,
  },
  { path: "/lorderli",
    element: <OrderListPage />,
  },
  

])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
)
