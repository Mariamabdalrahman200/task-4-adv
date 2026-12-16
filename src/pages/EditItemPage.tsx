import { useLoaderData, useNavigate } from "react-router-dom";
import type {
  AddItemInterface,
  InputInterface,
  ItemInterface,
} from "../interfaces";
import Form from "../components/AuthForm/Form";
import { useEffect, useState } from "react";
import axios from "axios";
import PageHeader from "../components/pageHeader/PageHeader";
import ProductForm from "../components/productForm/ProductForm";

const EditItemPage = () => {
    const navigate = useNavigate()
  const oldItem = useLoaderData<ItemInterface>();
  console.log(oldItem);
  const [data, setData] = useState<AddItemInterface>({
    name: oldItem.name,
    price: oldItem.price,
    image: null,
    submit: false,
  });
  useEffect(() => {
    if (data.submit) {
      axios
        .post(
          `https://dashboard-back-api.wasmer.app/api/items/${oldItem.id}`,
          {
            name: data.name ? data.name : oldItem.name,
            price: data.price ? data.price : oldItem.price,
            image: data.image,
            _method: "PUT",
          },
          {
            headers: {
              Authorization: localStorage.getItem("token"),
              Accept: "application/json",
              "Content-Type": "multipart/form-data",
            },
          },
        )
        .then(res=>{console.log(res.data)
            navigate("/dashboard")})

        .catch((err) => console.log(err));
    }
  }, [data]);

  const inputs: Array<InputInterface> = [
    {
      type: "text",
      name: "name",
      placeholder: "Enter the product name",
      oldValue: oldItem.name,
      label:"Name"
    },
    {
      type: "text",
      name: "price",
      placeholder: "Enter the product price",
      oldValue: oldItem.price,
      label:"Price"
    },
    {
      type: "file",
      name: "image",
      placeholder: "image",
      oldValue: oldItem.image,
      label:"Image"
    },
  ];

  return (
    <div>
      <PageHeader title="EDIT ITEM" />
     <ProductForm inputs={inputs} submitTitle="Save" setData={setData} />
    </div>
  );
};

export default EditItemPage;
