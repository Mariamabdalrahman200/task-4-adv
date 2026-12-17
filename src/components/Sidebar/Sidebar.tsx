import { useState, type ReactNode } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { FiLogOut, FiMenu } from 'react-icons/fi';
import "./Sidebar.css";
import { NavLink } from 'react-router-dom';

interface SidebarItem {
  content: string;
  route: string;
  icon: ReactNode;
  
}
interface SidebarProps {
  logo: string;
  userName: string;
  userImage: string;
  onLogout: () => void;
  items: SidebarItem[];
}
const Sidebar = ({
 logo,
  userName,
  userImage,
  onLogout,
  items,
}: SidebarProps) => {
    const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <>
      <Button type="button"
  variant="light"
  className="d-lg-none"
  onClick={handleShow}
  aria-label="Open sidebar">
       <FiMenu />

      </Button>

     

      <Offcanvas show={show} onHide={handleClose} responsive="lg"className="custom-sidebar   d-lg-flex flex-lg-column ">
        <Offcanvas.Header closeButton>


        </Offcanvas.Header>
        <Offcanvas.Body className="d-flex flex-column flex-grow-1">
              <div className="sidebar-logo d-inline-flex  align-self-center">
  <img src={logo} alt="" />
</div>
         <div className="sidebar-profile d-flex flex-column align-items-center">
  <img
    src={userImage}
    alt=""
    className="sidebar-avatar rounded-circle object-fit-cover"
  />
  <p className="sidebar-username mb-0 w-100 text-center text-lg-start">{userName}</p>
</div>     
<nav  className="d-flex flex-column gap-2">
  {items.map((item) => (
    <NavLink
      key={item.content}
      to={item.route}
      onClick={handleClose}
      className={({ isActive }) =>
        `sidebar-link d-flex  text-decoration-none text-dark ${isActive ? "active" : ""}`
      }
    >
       <div className=" d-flex align-items-center gap-2 sidebar-link-content">
    <span className="sidebar-icon">
    {item.icon}
  </span>
    <span>{item.content}</span>
  </div>
    </NavLink>
  ))}
</nav>
<button
    type="button"
    onClick={onLogout}
    className=" mt-auto d-flex align-items-center justify-content-center gap-3 border-0 bg-transparent text-dark"
  >
    <span>Logout</span>
    <FiLogOut size={17} />
  </button>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  )
}

export default Sidebar
