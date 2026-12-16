import {
  useRef,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";

import type { InputInterface } from "../../interfaces";

import { Form as BSForm, Button, Row, Col, Alert } from "react-bootstrap";
import "./Form.css"
import ImageUpload from "../ImageUpload/ImageUpload";

interface FormProps<T> {
  inputs: Array<InputInterface>;
  submitTitle: string;
  setData: Dispatch<SetStateAction<T>>;
  errorMessage?: string;
  
}
const Form = <T,>({ inputs, submitTitle, setData ,errorMessage}: FormProps<T>) => {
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
  <Alert variant="danger" className="mt-3">
    {errorMessage}
  </Alert>
)}
    </BSForm>
    
  );
};

export default Form;
