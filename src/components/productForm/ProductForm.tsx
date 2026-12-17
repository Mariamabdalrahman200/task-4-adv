import {
  useRef,
  useState,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";

import type { InputInterface } from "../../interfaces";

import { Form as BSForm, Button, Row, Col, Alert } from "react-bootstrap";
import "./productForm.css"
import ImageUpload from "../ImageUpload/ImageUpload";

interface ProductFormProps<T> {
  inputs: Array<InputInterface>;
  submitTitle: string;
  setData: Dispatch<SetStateAction<T>>;
  
}
const ProductForm = <T,>({ inputs, submitTitle, setData }: ProductFormProps<T>) => {
  const data = useRef<Record<string, unknown>>({});
const [errorMsg, setErrorMsg] = useState("");
  const sendData = (event: FormEvent) => {
    event.preventDefault();
if (imageInput && !imageInput.oldValue && !data.current[imageInput.name]) {
    setErrorMsg("Please select a product image first.");
    return;
  }
    setData({
      ...data.current,
      submit: true,
    } as T);
  };
  const textInputs = inputs.filter(
  (input) => input.type !== "file"
);

const imageInput = inputs.find(
  (input) => input.type === "file"
);

  return (
    <BSForm onSubmit={sendData} className="d-flex flex-column product-form">
        <Row className="gx-4 form-row">
  <Col md={6} className="d-flex flex-column text-inputs-col">
   {textInputs.map((input, index) => {
  return (
     <BSForm.Group key={index} >
      {input.label && (
        <BSForm.Label className="custom-label fw-medium fs-2 lh-1 mb-3">
          {input.label}
        </BSForm.Label>
      )}

      <BSForm.Control
        className="custom-input"
        type={input.type}
        name={input.name}
        placeholder={input.placeholder}
        defaultValue={input.oldValue}
        required
        onChange={(event) => {
          data.current = {
            ...data.current,
            [event.target.name]: event.target.value,
          };
        }}
      />
    </BSForm.Group>
   
  );
})}
  </Col>

 <Col md={6}  className="d-flex flex-column">
  {imageInput && (
    <BSForm.Group className="d-flex flex-column flex-grow-1">
         {imageInput.label && (
        <BSForm.Label className="custom-label fw-medium fs-2 lh-1 mb-3">
          {imageInput.label}
        </BSForm.Label>
      )}
      <ImageUpload
        pageType="product"
        oldValue={imageInput.oldValue}
        onChange={(file: File) => {
           setErrorMsg("");
          data.current = {
            ...data.current,
            [imageInput.name]: file,
          };
        }}
      />
      {errorMsg && (
  <Alert variant="danger" className="py-2 mt-2 mb-0">
    {errorMsg}
  </Alert>
)}
    </BSForm.Group>
  )}
</Col>
</Row>

      <Button
  type="submit"
  variant=""
className="submit-btn text-white fw-medium fs-2 lh-1 rounded-1 d-flex align-items-center justify-content-center mx-auto"

>
  {submitTitle}
</Button>
    </BSForm>
  );
};

export default ProductForm;
