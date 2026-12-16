import { useEffect, useState } from "react"
import type { AddItemInterface, InputInterface } from "../interfaces"
import axios from "axios"
import Form from "../components/AuthForm/Form"
import { useNavigate } from "react-router-dom"
import ProductForm from "../components/productForm/ProductForm"
import PageHeader from "../components/pageHeader/PageHeader"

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
                placeholder:"Enter the product name",
                 label:"Name",
                colMd:6
            },
           
    {
                type: "file",
                name: "image",
                placeholder:"image",
             label:"Image",
                colMd:6
            }, {
                type: "text",
                name: "price",
                placeholder:"Enter the product price",
                  label:"Price",
                colMd:6
            },
    
        ]
  return (
    <>
    <PageHeader title="ADD NEW ITEM" />
    <ProductForm
    inputs={inputs}
    setData={setData}
    submitTitle="Save"


    />
      
    </>
  )
}

export default AddItemPage
