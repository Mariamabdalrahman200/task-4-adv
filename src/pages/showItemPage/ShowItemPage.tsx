import { useLoaderData } from "react-router-dom";
import "./ShowItemPage.css"
import type { ItemInterface } from "../../interfaces";
import PageHeader from "../../components/pageHeader/PageHeader";

const ShowItemPage = () => {
const item = useLoaderData<ItemInterface>();

  return (
    <div className="flex-grow-1 d-flex flex-column">
      <PageHeader title={item.name} />

      <div className="show-item-content d-flex flex-column">

  
  <img
    src={item.image}
    alt={item.name}
  />


  <div className="item-info">


    <div className="d-flex justify-content-between">

      <div>
        <strong>Price:</strong>
        <span>{item.price}$</span>
      </div>

      <div>
        <strong>Added At:</strong>
        <span>{item.created_at}</span>
      </div>

    </div>

   
    <div className="d-flex justify-content-center">
      <strong>Updated At:</strong>
      <span>{item.updated_at}</span>
    </div>

  </div>

</div>
    </div>
  );
};


export default ShowItemPage
