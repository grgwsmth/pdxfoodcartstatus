import React from "react";
import "../styles/PodCard.scss";

function PodCardDescription({ children, className = "", ...props }) {
	return (
		<p className={`podcard__description f4 fw1 lh-copy ${className}`.trim()} {...props}>
			{children}
		</p>
	);
}

export default PodCardDescription;
