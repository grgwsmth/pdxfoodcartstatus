import React from "react";
import styled from "styled-components";

const StyledPodStatus = styled.div`
	display: inline-block;
	padding: var(--podstatus-padding-vertical) var(--podstatus-padding-horizontal);
	border-radius: var(--podstatus-border-radius);
	border: var(--podstatus-border);
	color: var(--podstatus-color);
	font-size: var(--podstatus-font-size);
	line-height: var(--podstatus-line-height);
	font-weight: var(--podstatus-font-weight);
	text-transform: var(--podstatus-text-transform);
	background-color: ${(props) =>
		props.$status === "open"
			? "var(--podstatus-background-color-open)"
			: "var(--podstatus-background-color-closed)"};
`;

function PodStatus({ status = "open", children, className = "", ...props }) {
	return (
		<StyledPodStatus $status={status} className={className.trim() || undefined} {...props}>
			{children}
		</StyledPodStatus>
	);
}

export default PodStatus;
