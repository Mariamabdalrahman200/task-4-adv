import { Link, useLoaderData, useNavigate } from "react-router-dom"
import type { ItemInterface } from "../../interfaces"
import { useEffect, useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import ProductCard from "../../components/ProductCard/ProductCard";
import"./Dashboard.css"
import Pagination from "../../components/Pagination/Pagination";
import { IoSearchOutline } from "react-icons/io5";
import axios from "axios";
import { getItems } from "../../main";

const mobileQuery = "(max-width: 772px)";
const getItemsPerPage = () => {
  return window.matchMedia(mobileQuery).matches ? 4 : 8;
};

const DashBoardPage = () => {
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage);
  const data = useLoaderData<ItemInterface[]>()
   const [items, setItems] = useState<ItemInterface[]>(data);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
const filteredItems = items.filter((item) =>
  item.name.toLowerCase().includes(searchTerm.toLowerCase())
);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const lastItemIndex = currentPage * itemsPerPage;
  const firstItemIndex = lastItemIndex - itemsPerPage;
  const currentItems = filteredItems.slice(firstItemIndex, lastItemIndex);
 
  useEffect(() => {
  const mediaQuery = window.matchMedia(mobileQuery);

  const handleChange = (event: MediaQueryListEvent) => {
    setItemsPerPage(event.matches ? 4 : 8);
      setCurrentPage(1);
  };


  mediaQuery.addEventListener("change", handleChange);
    

  return () => {
    mediaQuery.removeEventListener("change", handleChange);
  };
}, []);
    useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);
  const onDelete = async(id:number)=>{
        await axios.delete(`https://dashboard-back-api.wasmer.app/api/items/${id}`,
        {
              headers :{
                "Accept":"application/json",
                    "Authorization":localStorage.getItem("token"),
                }
        })
    .then(async (res) => {
      console.log(res);
      const updatedItems = await getItems();
      setItems(updatedItems);
      const newTotalPages = Math.ceil(updatedItems.length / itemsPerPage);
      if (currentPage > newTotalPages && newTotalPages > 0) {
        setCurrentPage(newTotalPages);
      }
    })
   
    
    .catch((err) => console.log(err));
     
    }
  return (
    <div className=" flex-grow-1 px-4 py-4 d-flex flex-column">
 <div className="position-relative col-12 col-md-9 col-lg-7 mb-5 mx-auto ">
  <Form.Control
    type="search"
    placeholder="Search product by name "
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
    className="search-input"
    
  />
  {!searchTerm && (
  <IoSearchOutline className=" position-absolute top-50 end-0 translate-middle-y me-3 pe-none" />
 )}
 </div>
<div className="products-section d-flex flex-column flex-grow-1">
  
      <div className="d-flex justify-content-end mb-4">
        <Link
          to="/dashboard/add"
          className="btn text-white fw-medium"
          style={{ backgroundColor: "#FEAF00" }}
        >
          ADD NEW PRODUCT
        </Link>
      </div>

 <div className="products-grid">
   {currentItems.length > 0 ? (
    currentItems.map((item) => (
      <ProductCard key={item.id} product={item} 
      onDelete={onDelete} />
    ))
  ) : (
    <p>No products found.</p>
  )}
</div>
<Pagination
  totalPages={totalPages}
  currentPage={currentPage}
  setCurrentPage={setCurrentPage}
/>
</div>
    </div>
  )
}

export default DashBoardPage