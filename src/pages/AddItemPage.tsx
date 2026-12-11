import { useEffect, useState } from "react"
import type { AddItemInterface, InputInterface } from "../interfaces"
import axios from "axios"
import Form from "../components/Form/Form"
import { useNavigate } from "react-router-dom"

const AddItemPage = () => {
    const navigate = useNavigate()
    const [data,setData]= useState<AddItemInterface>({
        name:"",
        price:"",
        image: null
    })
    useEffect(()=>{
        if(data.name!=""){
            axios.post("https://dashboard-back-api.wasmer.app/api/items", data, {
                headers :{
                    "Authorization":localStorage.getItem("token"),
                    "Accept":"application/json",
                    "Content-Type": "multipart/form-data"

                }
            })
            .then(res=>{console.log(res.data)
            navigate("/dashboard")})
            .catch(err=>console.log(err))

        }

    },[data])
    const inputs :Array<InputInterface>=[
            {
                type: "text",
                name: "name",
                placeholder:"Enter the product name"
            },
            {
                type: "text",
                name: "price",
                placeholder:"Enter the product price"
            },
    {
                type: "file",
                name: "image",
                placeholder:"image"
            }
    
        ]
  return (
    <>
    <Form
    inputs={inputs}
    setData={setData}
    submitTitle="addItem"


    />
      
    </>
  )
}

export default AddItemPage
