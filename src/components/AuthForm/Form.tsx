import {
  useRef,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";

import type { InputInterface } from "../../interfaces";

import { Form as BSForm, Button, Row, Col, Alert, Toast, ToastContainer } from "react-bootstrap";
import "./Form.css"
import ImageUpload from "../ImageUpload/ImageUpload";

interface FormProps<T> {
  inputs: Array<InputInterface>;
  submitTitle: string;
  setData: Dispatch<SetStateAction<T>>;
  errorMessage?: string;
   onCloseError?: () => void;
  
}
const Form = <T,>({ inputs, submitTitle, setData ,errorMessage,onCloseError}: FormProps<T>) => {
  const data = useRef<object>({});

  const sendData = (event: FormEvent) => {
    event.preventDefault();

    setData({
      ...data.current,
      submit: true,
    } as T);
  };
  

  return (
    <BSForm onSubmit={sendData}>
      <Row className="align-items-end gx-4 gy-3">
        {inputs.map((input, index) => {
          return (
            <Col key={index} xs={12} md={input.colMd ?? 12}>
              <BSForm.Group>
                {input.label && <BSForm.Label className="fw-medium lh-1 small custom-label">{input.label}</BSForm.Label>}

                {input.type === "file" ? (
  <ImageUpload
    oldValue={input.oldValue}
    onChange={(file:File) => {
      data.current = {
        ...data.current,
        [input.name]: file,
      };
    }}
  />
) : (<BSForm.Control
                className="custom-input"
                  type={input.type}
                  name={input.name}
                  placeholder={input.placeholder}
                  onChange={(event) => {
                    data.current = {
                      ...data.current,
                      [event.target.name]:
                        event.target.value,
                    };
                  }}
                  required
                  defaultValue={input.oldValue}
                />)}
              </BSForm.Group>
            </Col>
          );
        })}
      </Row>

      <Button
  type="submit"
  variant=""
  className="text-white w-100 mt-3 py-2 submit-btn"
>
  {submitTitle}
</Button>
     

 {errorMessage && (
<ToastContainer
  className="position-fixed bottom-0 start-50 translate-middle-x w-100 p-0"
  style={{ zIndex: 1080, maxWidth: "476px" }}
>
  <Toast
    show={Boolean(errorMessage)}
    onClose={onCloseError}
    delay={2000}
    autohide
    className="w-100 rounded-top-4 rounded-bottom-0 border-0 bg-danger text-white shadow"
  >
    <Toast.Body className="text-center fw-medium fs-6 py-4">
      {errorMessage}
    </Toast.Body>
  </Toast>
</ToastContainer>


)}
    </BSForm>
    
  );
};

export default Form;
