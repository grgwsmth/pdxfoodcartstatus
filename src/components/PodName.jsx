import React from "react";
import styled from "styled-components";
import PodStatus from "./PodStatus";

const StyledPodName = styled.div`
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: 1rem;
	padding-bottom: 0.5rem;
	border-bottom: 1px solid #666;
	margin-bottom: 1rem;
`;

function PodName({ name, status = "open", children, className = "", ...props }) {
	return (
		<StyledPodName className={className.trim() || undefined} {...props}>
			<h2 className="mb0 f2 fw2 lh-title">{name || children}</h2>
			<PodStatus status={status}>{status === "open" ? "Open Now" : "Closed Now"}</PodStatus>
		</StyledPodName>
	);
}

export default PodName;
