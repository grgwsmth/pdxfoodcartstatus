import React from "react";
import styled from "styled-components";
import PodName from "./PodName";
import PodCardImage from "./PodCardImage";
import PodCardDescription from "./PodCardDescription";

const StyledPodCard = styled.div`
	background-color: white;
	box-shadow: 0 1px 8px 0 rgba(0, 0, 0, 0.1);
	border-radius: 8px;
	padding: 1rem;
	margin-bottom: 1.5rem;
`;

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
		<StyledPodCard className={className.trim() || undefined} {...props}>
			{name && <PodName name={name} status={status} />}
			{image && <PodCardImage src={image} alt={imageAlt || ""} />}
			{description && <PodCardDescription>{description}</PodCardDescription>}
			{children}
		</StyledPodCard>
	);
}

export default PodCard;
