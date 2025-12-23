import React from "react";
import "../styles/Button.scss";

function Button({ children, type = "button", className = "", ...props }) {
	return (
		<button className={`button ${className}`.trim()} type={type} {...props}>
			{children}
		</button>
	);
}

export default Button;
