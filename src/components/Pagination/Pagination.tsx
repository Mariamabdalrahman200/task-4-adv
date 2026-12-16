import { Button } from "react-bootstrap";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import "./Pagination.css"
interface PaginationProps {
  totalPages: number;
  currentPage: number;
  setCurrentPage: (page: number) => void;
}
const Pagination = ({ totalPages, currentPage, setCurrentPage }: PaginationProps) => {
  const pages: number[] = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }
    return (
 <div className="pagination">
    <Button
      variant="light"
      className="pagination-page"
      disabled={currentPage === 1}
      onClick={() => setCurrentPage(currentPage - 1)}
    >
      <FiChevronLeft />
    </Button>
      {pages.map((page) => (
               <Button
          key={page}
          variant="light"
          className={`pagination-page ${
            currentPage === page ? "active-page" : ""
          }`}
          onClick={() => setCurrentPage(page)}
        >
          {page}
        </Button>
        
        
      )
      )
      }
          <Button
      variant="light"
      className="pagination-page"
      disabled={currentPage === totalPages}
      onClick={() => setCurrentPage(currentPage + 1)}
    >
      <FiChevronRight />
    </Button>
    </div>
  )
}

export default Pagination
