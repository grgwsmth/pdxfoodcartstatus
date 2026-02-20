import React from "react";

function ButtonGroup({ children, className = "", ...props }) {
	return (
		<div className={`button-group ${className}`.trim()} {...props}>
			{children}
		</div>
	);
}

export default ButtonGroup;
