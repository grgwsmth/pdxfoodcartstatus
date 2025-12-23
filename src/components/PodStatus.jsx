import React from "react";
import "../styles/PodStatus.scss";

function PodStatus({ status = "open", children, className = "", ...props }) {
	const statusClass = status === "open" ? "pod-status-open" : "pod-status-closed";

	return (
		<div className={`pod-status ${statusClass} ${className}`.trim()} {...props}>
			{children}
		</div>
	);
}

export default PodStatus;
