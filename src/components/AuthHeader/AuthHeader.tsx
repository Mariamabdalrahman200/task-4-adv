
import "./AuthHeader.css"
interface AuthHeaderProps {
    title: string,
    description: string,
    focalXLogo: string,
    className?: string
}

const AuthHeader = ({ title, description,focalXLogo,className="" }: AuthHeaderProps) => {
    return (
        <div className={`auth-header text-center ${className}`}>

            <img
                src={focalXLogo}
                alt="Focal X"
                className="auth-logo d-block mx-auto mb-4"
            />

            <h2 className="mb-2">{title}</h2>

            <p className="mb-0">{description}</p>

        </div>
    );
};

export default AuthHeader;