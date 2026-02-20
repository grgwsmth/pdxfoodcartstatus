import React from "react";

function PodCardDescription({ children, className = "", ...props }) {
	return (
		<p className={`f4 fw1 lh-copy ${className}`.trim()} {...props}>
			{children}
		</p>
	);
}

export default PodCardDescription;
