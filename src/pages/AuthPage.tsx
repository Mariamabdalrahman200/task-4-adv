import { Container } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'

const AuthPage = () => {
  return (
        <div
            style={{
                background: "linear-gradient(45deg, #FEAF00 0%, #F8D442 100%)",
                minHeight: "100vh"
            }}
        >
            <Container
                fluid
                className="min-vh-100 d-flex justify-content-center align-items-center py-4 py-md-2 py-xxl-4"
            >
                <Outlet />
            </Container>
        </div>
    )
}

export default AuthPage
