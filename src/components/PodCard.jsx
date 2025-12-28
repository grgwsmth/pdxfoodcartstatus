import React from "react";
import "../styles/PodCard.scss";
import PodName from "./PodName";
import PodCardImage from "./PodCardImage";
import PodCardDescription from "./PodCardDescription";

function PodCard({
	name,
	status,
	image,
	imageAlt,
	description,
	children,
	className = "",
	...props
}) {
	return (
		<div className={`podcard ${className}`.trim()} {...props}>
			{name && <PodName name={name} status={status} />}
			{image && <PodCardImage src={image} alt={imageAlt || ""} />}
			{description && <PodCardDescription>{description}</PodCardDescription>}
			{children}
		</div>
	);
}

export default PodCard;
