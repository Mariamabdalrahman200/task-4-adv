import { useLoaderData } from "react-router-dom";
import "./ShowItemPage.css"
import type { ItemInterface } from "../../interfaces";
import PageHeader from "../../components/pageHeader/PageHeader";
import { useState } from "react";
import defaultImg from "../../assets/img/item_img.png";
const formatDate = (dateString: string) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-GB");
};
const ShowItemPage = () => {
const item = useLoaderData<ItemInterface>();
 const [imgError, setImgError] = useState<boolean>(false);

  return (
    <div className="flex-grow-1 d-flex flex-column">
      <PageHeader title={item.name} />

      <div className="show-item-content flex-grow-1 d-flex flex-column align-items-center justify-content-between">

  
  <img
          src={imgError || !item.image ? defaultImg : item.image}
          alt={item.name}
          className="show-item-img"
          onError={() => setImgError(true)}
        />



    <div className="d-flex flex-column flex-sm-row align-items-center justify-content-sm-between w-100 gap-3">

      <p className="item-detail mb-0">
    Price: <span>{item.price}$</span>
  </p>

  <p className="item-detail mb-0">
    Added At: <span>{formatDate(item.created_at)}</span>
  </p>

    </div>

   
    <div className="d-flex justify-content-center">
   <p className="item-detail mb-0">
    Updated At: <span>{formatDate(item.updated_at)}</span>
  </p>
    </div>

  

</div>
    </div>
  );
};


export default ShowItemPage
