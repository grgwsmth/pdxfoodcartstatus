import React from "react";

function Tag({ status }) {
	const statusBgClass = status === "open" ? "bg-dark-green" : "bg-dark-red";
	const label = status === "open" ? "Open now" : "Closed";
	return (
		<div className={`dib ph3 pv2 bn br2 f6 lh-solid ttu b white nowrap ${statusBgClass}`}>
			{label}
		</div>
	);
}

export default Tag;
