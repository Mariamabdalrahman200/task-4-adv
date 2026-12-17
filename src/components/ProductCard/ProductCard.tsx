import { useNavigate } from "react-router-dom";
import type { ItemInterface } from "../../interfaces";
import "./ProductCard.css"
import axios from "axios";
import { useState } from "react";
import { Button, Modal } from "react-bootstrap";
import defaultImg from"../../assets/img/item_img.png"
interface ProductCardProps {
  product: ItemInterface;
  onDelete: (id: number) => Promise<void>;
 
}
const ProductCard = ({ product, onDelete }: ProductCardProps) => {
    const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [imgError, setImgError] = useState(false);
    const navigate = useNavigate();
  return (
    <>
     <div className="product-card" onClick={() => navigate(`items/${product.id}`)}>

      <img
  src={imgError || !product.image ? defaultImg : product.image}
  alt={product.name}
  onError={() => setImgError(true)}
/>

      <div className="product-card-hover">

        <h5>{product.name}</h5>



       <div className="card-buttons">
  <button type="button" className="btn-edit" onClick={(event) => {
    event.stopPropagation();
    navigate(`edit/${product.id}`);
  }}>Edit</button>
  <button type="button" className="btn-delete"   onClick={(event) => {
    event.stopPropagation();
    setShowDeleteModal(true);
  }}>delete</button>
</div>

      </div>

    </div>
    <Modal
  show={showDeleteModal}
  onHide={() => setShowDeleteModal(false)}
  centered
  dialogClassName="delete-modal-dialog"
  contentClassName="delete-modal-content"
>
  
  <Modal.Body className="p-0 text-center fw-semibold text-uppercase lh-1 delete-modal-title">
    Are you sure you want to delete the product?
  </Modal.Body>

  <Modal.Footer className="p-0 border-0 justify-content-center m-footer">
    <Button
      variant="danger"
    onClick={async () => {
    await onDelete(product.id);
    setShowDeleteModal(false);
  }}
       className="modal-btn text-white fw-medium fs-2 lh-1 rounded-1 d-flex align-items-center justify-content-center"
    >
      Yes
    </Button>
    <Button
      variant="secondary"
       onClick={() => setShowDeleteModal(false)}
      className="modal-btn text-white fw-medium fs-2 lh-1 rounded-1 d-flex align-items-center justify-content-center"
    >
      No
    </Button>

    
  </Modal.Footer>
</Modal>
   </>
  )
}

export default ProductCard
