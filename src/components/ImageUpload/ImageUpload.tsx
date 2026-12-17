import "./ImageUpload.css"
import { useRef, useState } from "react";
import CloudIcon from "../../assets/img/Upload icon.svg"
import defaultImg from "../../assets/img/item_img.png"
interface ImageUploadProps {
    
  oldValue?: string;
  onChange: (file: File) => void;
  pageType?: "profile" | "product";
}
const ImageUpload = ({ oldValue, onChange, pageType = "profile" }: ImageUploadProps) => {
    const fileUploadRef = useRef<HTMLInputElement>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(
  oldValue ?? null
);
const [imgError, setImgError] = useState(false);
const handleImageClick = () => {
  fileUploadRef.current?.click();
};
const handleImageChange = (
  event: React.ChangeEvent<HTMLInputElement>
) => {
  const file = event.target.files?.[0];

  if (file) {
      setImgError(false);
    setImagePreview(URL.createObjectURL(file));
    onChange(file);
  }
};
  return (
    <div className={pageType === "product" ? "d-flex flex-column flex-grow-1" : ""}>
         <input
        type="file"
  hidden
  ref={fileUploadRef}
  onChange={handleImageChange}
      />

      <div
  className={`upload-box ${pageType} d-flex justify-content-center align-items-center rounded-1 overflow-hidden`}
  onClick={handleImageClick}
>

{imagePreview ? (
  <img
    src={imgError ? defaultImg : imagePreview}
    alt="Product preview"
    className="preview-img"
    onError={() => setImgError(true)}
  />
) : (
  <div className="upload-placeholder">
    <img src={CloudIcon} alt="Upload" />
  </div>
)}
</div>

      
    </div>
  )
}

export default ImageUpload
