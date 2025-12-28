import React from "react";
import "../styles/PodName.scss";
import PodStatus from "./PodStatus";

function PodName({ name, status = "open", children, className = "", ...props }) {
	return (
		<div className={`pod-name ${className}`.trim()} {...props}>
			<h2 className="mb0 f2 fw2 lh-title">{name || children}</h2>
			<PodStatus status={status}>{status === "open" ? "Open Now" : "Closed Now"}</PodStatus>
		</div>
	);
}

export default PodName;
