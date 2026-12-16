import { useNavigate } from "react-router-dom";
import type { ItemInterface } from "../../interfaces";
import "./ProductCard.css"
interface ProductCardProps {
  product: ItemInterface;
 
}
const ProductCard = ({ product }: ProductCardProps) => {
    const navigate = useNavigate();
  return (
     <div className="product-card" onClick={() => navigate(`items/${product.id}`)}>

      <img
        src={product.image}
        alt={product.name}
      />

      <div className="product-card-hover">

        <h5>{product.name}</h5>



       <div className="card-buttons">
  <button type="button" className="btn-edit" onClick={(event) => {
    event.stopPropagation();
    navigate(`edit/${product.id}`);
  }}>Edit</button>
  <button type="button" className="btn-delete">delete</button>
</div>

      </div>

    </div>
  )
}

export default ProductCard
