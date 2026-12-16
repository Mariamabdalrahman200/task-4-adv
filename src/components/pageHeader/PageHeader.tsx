import "./PageHeader.css"
import { IoChevronBack } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';

interface PageHeaderProps {
  title: string;
}
const PageHeader = ({ title }: PageHeaderProps) => {
    const navigate = useNavigate();
  return (
   <div className="page-header d-flex flex-column align-items-start">
      <button
        type="button"
        className="back-btn d-flex align-items-center justify-content-center rounded-circle p-0"
        onClick={() => navigate("/dashboard")}
      >
        <IoChevronBack />
      </button>

      <h1 className="page-title">{title}</h1>
    </div>
  )
}

export default PageHeader
