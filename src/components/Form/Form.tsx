import {
  useRef,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";

import type { InputInterface } from "../../interfaces";

import { Form as BSForm, Button, Row, Col } from "react-bootstrap";
import "./Form.css"

interface FormProps<T> {
  inputs: Array<InputInterface>;
  submitTitle: string;
  setData: Dispatch<SetStateAction<T>>;
}

const Form = <T,>({ inputs, submitTitle, setData }: FormProps<T>) => {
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

                {input.type == "file" && input.oldValue ? (
                  <img
                    width={200}
                    src={input.oldValue}
                    alt="Old image"
                    className="d-block mb-2"
                  />
                ) : (
                  ""
                )}

                <BSForm.Control
                className="custom-input"
                  type={input.type}
                  name={input.name}
                  placeholder={input.placeholder}
                  onChange={(event) => {
                    data.current = {
                      ...data.current,
                      [event.target.name]:
                        input.type == "file"
                          ? (event.target as HTMLInputElement).files?.[0]
                          : event.target.value,
                    };
                  }}
                  required={
                    input.type != "file" && input.oldValue
                      ? true
                      : !input.oldValue
                  }
                  defaultValue={input.type != "file" ? input.oldValue : ""}
                />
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
    </BSForm>
  );
};

export default Form;
