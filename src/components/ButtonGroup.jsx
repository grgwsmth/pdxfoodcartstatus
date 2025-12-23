import React from "react";
import "../styles/ButtonGroup.scss";

function ButtonGroup({ children, className = "", ...props }) {
	return (
		<div className={`button-group ${className}`.trim()} {...props}>
			{children}
		</div>
	);
}

export default ButtonGroup;
