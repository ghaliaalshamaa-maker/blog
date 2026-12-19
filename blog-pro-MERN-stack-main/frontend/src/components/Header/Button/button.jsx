import "./button.css";
import { Link } from "react-router-dom";

const Button = ({ text, children, variant = "primary", to, className = "", ...props }) => {
    const buttonClassName = `custom-button ${variant} ${className}`.trim();
    const content = children ?? text;

    if (to) {
        return <Link to={to} className={buttonClassName} {...props}>{content}</Link>;
    }

    return <button className={buttonClassName} {...props}>{content}</button>;
};

export default Button;
