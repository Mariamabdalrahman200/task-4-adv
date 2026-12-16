import "./ImageUpload.css"
import { useRef, useState } from "react";
import CloudIcon from "../../assets/img/Upload icon.svg"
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
const handleImageClick = () => {
  fileUploadRef.current?.click();
};
const handleImageChange = (
  event: React.ChangeEvent<HTMLInputElement>
) => {
  const file = event.target.files?.[0];

  if (file) {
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
  <img src={imagePreview} alt="Product preview" className="preview-img" />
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
